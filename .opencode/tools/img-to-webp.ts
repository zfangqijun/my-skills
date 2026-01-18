import { tool } from "@opencode-ai/plugin";
import sharp from "sharp";
import fs from "fs/promises";

const DESCRIPTION = `img转webp`;

export default tool({
  description: DESCRIPTION,
  args: {
    img: tool.schema.string().describe("图片文件路径"),
    out: tool.schema.string().describe("webp文件路径"),
  },
  execute: async (args) => {
    const { img, out } = args;
    await sharp(await fs.readFile(img))
      .webp()
      .toFile(out);
    return "success";
  },
});
