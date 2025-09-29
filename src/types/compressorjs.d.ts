declare module 'compressorjs' {
  interface CompressorOptions {
    quality?: number;
    maxWidth?: number;
    maxHeight?: number;
    minWidth?: number;
    minHeight?: number;
    width?: number;
    height?: number;
    resize?: 'none' | 'contain' | 'cover';
    mimeType?: string;
    convertSize?: number;
    success?: (result: File | Blob) => void;
    error?: (error: Error) => void;
  }

  class Compressor {
    constructor(file: File | Blob, options?: CompressorOptions);
  }

  export = Compressor;
}
