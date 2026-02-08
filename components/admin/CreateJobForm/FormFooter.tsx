import { Button } from "@heroui/button";

export default function FormFooter() {
  return (
    <div className="sticky bottom-0 right-0 left-0 border-t border-divider bg-background">
      <div className="mx-auto max-w-7xl px-6 py-4 flex justify-end gap-3">
        <Button variant="light">Save Draft</Button>
        <Button variant="bordered">Preview</Button>
        <Button color="primary" type="submit">
          Publish
        </Button>
      </div>
    </div>
  );
}
