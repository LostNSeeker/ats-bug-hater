declare module 'mammoth' {
  interface ExtractRawTextOptions {
    buffer: Buffer;
    includeDefaultStyleMap?: boolean;
    includeEmbeddedStyleMap?: boolean;
  }

  interface ExtractRawTextResult {
    value: string;
    messages: Array<{
      type: string;
      message: string;
    }>;
  }

  function extractRawText(options: ExtractRawTextOptions): Promise<ExtractRawTextResult>;

  export { extractRawText, ExtractRawTextOptions, ExtractRawTextResult };
}
