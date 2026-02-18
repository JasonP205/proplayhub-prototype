import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { pltoast } from "@/lib/pl-toast";
import { cn } from "@/lib/utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

interface ConfirmationBoxProps {
  title?: string;
  description?: string;
  actionText: string;
  cancelText?: string;
  className?: string;
  onConfirm: () => void;
  children?: React.ReactNode;
}

const ConfirmationBox = ({ title, description, actionText, cancelText, className, onConfirm, children }: ConfirmationBoxProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger className={cn("w-full", className)}>
        {actionText}
        {children}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{cancelText || "Cancel"}</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Confirm</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default ConfirmationBox