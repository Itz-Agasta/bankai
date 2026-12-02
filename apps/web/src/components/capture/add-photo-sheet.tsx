import { Camera, Images } from "lucide-react";
import { useRef } from "react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

/** Camera or library, like a chat app's attach sheet. Android's photo picker has no camera, so both are explicit. */
export function AddPhotoSheet({
  label,
  open,
  multiple,
  onClose,
  onFiles,
}: {
  label: string | null;
  open: boolean;
  multiple: boolean;
  onClose: () => void;
  onFiles: (files: File[]) => void;
}) {
  const camera = useRef<HTMLInputElement>(null);
  const library = useRef<HTMLInputElement>(null);
  const take = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = [...(e.target.files ?? [])];
    e.target.value = "";
    if (files.length) onFiles(files);
    onClose();
  };
  const option =
    "press flex h-16 w-full items-center gap-4 px-4 text-left text-base active:bg-well";
  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="bottom"
        className="gap-0 rounded-t-sheet border-0 bg-canvas px-4 pb-[calc(env(safe-area-inset-bottom,0px)+16px)] pt-3"
      >
        <div aria-hidden="true" className="mx-auto mb-4 h-1 w-9 rounded-full bg-line-strong" />
        <SheetTitle className="text-lg font-semibold tracking-[-0.01em]">
          {label ? `Add ${label.toLowerCase()}` : "Add photos"}
        </SheetTitle>
        <SheetDescription className="mt-1 text-sm text-muted">
          Straight on, no glare, the whole plate in frame.
        </SheetDescription>
        <div className="mt-4 overflow-hidden rounded-panel bg-surface">
          <button type="button" className={option} onClick={() => camera.current?.click()}>
            <span className="flex size-10 items-center justify-center rounded-full bg-well">
              <Camera className="size-5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            Take photo
          </button>
          <div className="ml-[72px] h-px bg-line" />
          <button type="button" className={option} onClick={() => library.current?.click()}>
            <span className="flex size-10 items-center justify-center rounded-full bg-well">
              <Images className="size-5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            Choose from library
          </button>
        </div>
        <input
          ref={camera}
          type="file"
          accept="image/*"
          capture="environment"
          hidden
          onChange={take}
        />
        <input
          ref={library}
          type="file"
          accept="image/*"
          multiple={multiple}
          hidden
          onChange={take}
        />
      </SheetContent>
    </Sheet>
  );
}
