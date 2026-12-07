import { Buffer } from "node:buffer";

import { expect, it } from "vitest";

import { zip } from "../demo/zip.js";

it("stores UTF-8 filenames and data, with checksums and a directory that points back to each file", async () => {
  const blob = zip([{ filename: "first.svg", data: "123456789" }, { filename: "家紋.svg", data: "<title>家紋</title>" }]);
  const archive = Buffer.from(await blob.arrayBuffer());
  expect(blob.type).toBe("application/zip");
  expect(archive.readUInt32LE(0)).toBe(0x04034b50);
  expect(archive.readUInt32LE(14)).toBe(0xcbf43926);
  const end = archive.length - 22;
  expect(archive.readUInt32LE(end)).toBe(0x06054b50);
  expect(archive.readUInt16LE(end + 10)).toBe(2);
  const directory = archive.readUInt32LE(end + 16);
  const next = directory + 46 + archive.readUInt16LE(directory + 28);
  expect(archive.readUInt32LE(next)).toBe(0x02014b50);
  expect(archive.readUInt16LE(next + 8)).toBe(0x0800);
  const nameAt = archive.readUInt32LE(next + 42) + 30;
  expect(archive.subarray(nameAt, nameAt + Buffer.byteLength("家紋.svg")).toString()).toBe("家紋.svg");
  expect(archive.subarray(nameAt + Buffer.byteLength("家紋.svg"), directory).toString()).toBe("<title>家紋</title>");
});
