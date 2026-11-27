"use client";

import { useState } from "react";

import { FaArrowRight } from "react-icons/fa6";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { useToast } from "../ui/use-toast";
import ContactForm from "./contact-form";
import { startScroll, stopScroll } from "@/components/motion";

const ContactDialog = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleOnSubmit = async (values) => {
    try {
      setIsSubmitting(true);

      // Send the form data to your API endpoint that connects to Discord
      const response = await fetch("https://contact-75dphtgoya-uc.a.run.app", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      // Show success toast
      toast({
        title: "Message has been sent successfully",
        description: "I'll get back to you soon.",
      });

      setIsOpen(false);
      startScroll();
    } catch (error) {
      // Show error toast
      toast({
        title: "Error sending message",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(o) => {
        setIsOpen(o);
        o ? stopScroll() : startScroll();
      }}
    >
      <DialogTrigger asChild>
        {children || (
          <Button size="lg">
            Let&apos;s talk <FaArrowRight size="14px" />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent data-lenis-prevent className="max-h-[90dvh] w-[calc(100vw-2rem)] max-w-lg overflow-y-auto rounded-3xl text-sm">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Slide into my inbox ✉️</DialogTitle>
          <DialogDescription>
            Got an app idea, a role, or just want to say hi? I reply fast.
          </DialogDescription>
        </DialogHeader>
        <ContactForm
          handleOnSubmit={handleOnSubmit}
          isSubmitting={isSubmitting}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ContactDialog;
