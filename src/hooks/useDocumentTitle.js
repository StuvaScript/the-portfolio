import { useEffect } from "react";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} • Your Name` : "Your Name — Portfolio";
  }, [title]);
}
