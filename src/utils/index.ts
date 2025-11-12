// type ColorFormat = 'rgb' | 'rgba' | 'hex' | '#';
import * as SparkMD5 from "spark-md5";

export function deriveColor(color: string, factor: number): string {
  const [, r, g, b, a = '1'] = /rgba?\(([^,]+),([^,]+),([^,]+)(?:,([^)]+))?\)/.exec(color) || [];
  const [, hex] = /#([0-9a-f]{3,8})/i.exec(color) || [];

  if (r && g && b) {
    const alpha = parseFloat(a);
    return `rgba(${[r, g, b].map(c => Math.round(c * factor)).join(', ')}, ${Math.max(0, Math.min(1, alpha * factor)).toFixed(2)})`;
  } else if (hex) {
    const isShortHex = hex.length === 3 || hex.length === 4;
    const hexFull = isShortHex
      ? hex.split('').map(h => h + h).join('')
      : hex;

    const alpha = hex.length === 8 ? parseInt(hexFull.substring(6), 16) / 255 : 1;
    const newAlpha = Math.max(0, Math.min(1, alpha * factor)).toFixed(2);

    const newHex = hexFull.substring(0, 6);
    return `#${isShortHex ? newHex.substring(0, 3) : newHex}${hex.length === 8 ? Math.round(newAlpha * 255).toString(16).padStart(2, '0') : ''}`;
  }

  throw new Error('Unsupported color format');
}

export function snakeToCamel(snakeStr: string): string {
  return snakeStr.replace(/_(\w)/g, (m, g1) => g1.toUpperCase());
}

export function snakeToCamelDeep(obj: Record<string, any>): Record<string, any> {
  const transformKey = (key: string): string =>
    key !== null && typeof key === 'string' ? snakeToCamel(key) : key;

  if (Array.isArray(obj)) {
    return obj.map((value) => snakeToCamelDeep(value));
  }

  if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj).reduce((result, key) => {
      const camelCaseKey = transformKey(key);
      if (camelCaseKey !== null) {
        result[camelCaseKey] = snakeToCamelDeep(obj[key]);
      }
      return result;
    }, {} as Record<string, any>);
  }

  return obj;
}

export function camelToSnake(camelStr: string): string {
  return camelStr.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
}

export function camelToSnakeDeep(obj: Record<string, any>): Record<string, any> {
  const transformKey = (key: string): string =>
    key !== null && typeof key === 'string' ? camelToSnake(key) : key;

  if (Array.isArray(obj)) {
    return obj.map((value) => camelToSnakeDeep(value));
  }

  if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj).reduce((result, key) => {
      const snakeCaseKey = transformKey(key);
      result[snakeCaseKey] = camelToSnakeDeep(obj[key]);
      return result;
    }, {} as Record<string, any>);
  }

  return obj;
}

 export async function calculateFileChecksum(file: File): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (event: ProgressEvent<FileReader>) => {
      if (event.target?.readyState === FileReader.DONE) {
        const arrayBuffer = event.target.result as ArrayBuffer;
        
        crypto.subtle.digest('SHA-256', arrayBuffer)
          .then(hash => {
            const hashArray = Array.from(new Uint8Array(hash));
            const hashHex = hashArray
              .map(b => b.toString(16).padStart(2, '0'))
              .join('');
            
            resolve(hashHex);
          })
          .catch(error => {
            reject(error);
          });
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Error reading file'));
    };
    
    reader.readAsArrayBuffer(file);
  });
}

export const computeChecksumMd5 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const chunkSize = 1024 * 1024; // Read in chunks of 1MB
    const spark = new SparkMD5.ArrayBuffer();
    const fileReader = new FileReader();

    let cursor = 0; // current cursor in file

    fileReader.onerror = function (): void {
      reject("MD5 computation failed - error reading the file");
    };

    // read chunk starting at `cursor` into memory
    function processChunk(chunk_start: number): void {
      const chunk_end = Math.min(file.size, chunk_start + chunkSize);
      fileReader.readAsArrayBuffer(file.slice(chunk_start, chunk_end));
    }

    // when it's available in memory, process it
    // If using TS >= 3.6, you can use `FileReaderProgressEvent` type instead
    // of `any` for `e` variable, otherwise stick with `any`
    // See https://github.com/Microsoft/TypeScript/issues/25510
    fileReader.onload = function (e: any): void {
      spark.append(e.target.result); // Accumulate chunk to md5 computation
      cursor += chunkSize; // Move past this chunk
      if (cursor < file.size) {
        // Enqueue next chunk to be accumulated
        processChunk(cursor);
      } else {
        // Computation ended, last chunk has been processed. Return as Promise value.
        // This returns the base64 encoded md5 hash, which is what
        // Rails ActiveStorage or cloud services expect
        resolve(btoa(spark.end(true)));

        // If you prefer the hexdigest form (looking like
        // '7cf530335b8547945f1a48880bc421b2'), replace the above line with:
        // resolve(spark.end());
      }
    };

    processChunk(0);
  });
};

// Export password validators
export * from './validators';

