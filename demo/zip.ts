// A ZIP with stored files. The preview and its export need no compression library.
const encoder = new TextEncoder();

const crcOf = (bytes: Uint8Array) => {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }

  return (crc ^ 0xffffffff) >>> 0;
};

export function zip(files: readonly { filename: string; data: string }[]) {
  const local: BlobPart[] = [];
  const directory: BlobPart[] = [];
  let offset = 0;
  let directorySize = 0;
  for (const { filename, data } of files) {
    const name = encoder.encode(filename);
    const bytes = encoder.encode(data);
    const crc = crcOf(bytes);
    const header = new DataView(new ArrayBuffer(30));
    header.setUint32(0, 0x04034b50, true);
    header.setUint16(4, 20, true);
    header.setUint16(6, 0x0800, true); // UTF-8 names.
    header.setUint16(12, 0x21, true); // 1980-01-01.
    header.setUint32(14, crc, true);
    header.setUint32(18, bytes.length, true);
    header.setUint32(22, bytes.length, true);
    header.setUint16(26, name.length, true);
    local.push(header.buffer, name, bytes);

    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(4, 20, true);
    new Uint8Array(entry.buffer, 6, 26).set(new Uint8Array(header.buffer, 4, 26));
    entry.setUint32(42, offset, true);
    directory.push(entry.buffer, name);
    directorySize += entry.byteLength + name.length;
    offset += header.byteLength + name.length + bytes.length;
  }

  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);

  return new Blob([...local, ...directory, end.buffer], { type: "application/zip" });
}
