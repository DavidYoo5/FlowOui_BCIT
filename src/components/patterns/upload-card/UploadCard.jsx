import { CloudUpload } from "lucide-react";
import { cn } from "@/lib/utils";
import "@/components/ui/Button.css";
import "./UploadCard.css";

// Document upload slot (BEM block: .upload-card). `status` is the small line under the button,
// e.g. "PDF · Maximum 4 MB". The "Choose file" button is a <label> for the hidden file input:
// clicking a label opens its input, so no JavaScript is needed to open the file picker.
export function UploadCard({
    id = "upload",
    title = "Choose a file to upload",
    description = "Add a file from your device.",
    status,
    accept,
    className,
}) {
    return (
        <div className={cn("upload-card", className)}>
            <CloudUpload
                className="upload-card__icon"
                strokeWidth={1.5}
                aria-hidden
            />
            <p className="upload-card__title">{title}</p>
            {description && (
                <p className="upload-card__description">{description}</p>
            )}
            <label
                htmlFor={id}
                className="button button--primary upload-card__button"
            >
                Choose file
            </label>
            {status && <p className="upload-card__status">{status}</p>}
            <input
                id={id}
                type="file"
                accept={accept}
                className="visually-hidden"
            />
        </div>
    );
}
