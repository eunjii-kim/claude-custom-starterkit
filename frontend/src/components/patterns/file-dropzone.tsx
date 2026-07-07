"use client";

import { FileIcon, UploadIcon, XIcon } from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone, type Accept } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FileDropzoneProps = {
  onFilesChange?: (files: File[]) => void;
  accept?: Accept;
  multiple?: boolean;
  maxSizeMb?: number;
};

/** react-dropzone 기반 파일 업로드 UI (드래그앤드롭 + 목록/제거) */
export function FileDropzone({
  onFilesChange,
  accept,
  multiple = true,
  maxSizeMb = 20,
}: FileDropzoneProps) {
  const [files, setFiles] = useState<File[]>([]);

  const onDrop = useCallback(
    (accepted: File[]) => {
      const next = multiple ? [...files, ...accepted] : accepted;
      setFiles(next);
      onFilesChange?.(next);
    },
    [files, multiple, onFilesChange]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple,
    maxSize: maxSizeMb * 1024 * 1024,
  });

  const removeFile = (index: number) => {
    const next = files.filter((_, i) => i !== index);
    setFiles(next);
    onFilesChange?.(next);
  };

  return (
    <div className="flex flex-col gap-3">
      <div
        {...getRootProps()}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed p-8 text-center transition-colors",
          isDragActive ? "border-primary bg-primary/5" : "border-input"
        )}
      >
        <input {...getInputProps()} />
        <UploadIcon className="size-6 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          파일을 끌어다 놓거나 클릭해서 선택하세요 (최대 {maxSizeMb}MB)
        </p>
      </div>
      {files.length > 0 && (
        <ul className="flex flex-col gap-1.5">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm"
            >
              <FileIcon className="size-4 shrink-0 text-muted-foreground" />
              <span className="flex-1 truncate">{file.name}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={() => removeFile(index)}
              >
                <XIcon />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
