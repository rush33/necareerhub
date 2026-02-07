"use client";

import { Button } from "@heroui/button";
import { useFormStatus } from "react-dom";

type SubmitButtonProps = {
  label: string;
};

export function SubmitButton({ label }: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button
      color="primary"
      isDisabled={pending}
      isLoading={pending}
      type="submit"
    >
      {label}
    </Button>
  );
}
