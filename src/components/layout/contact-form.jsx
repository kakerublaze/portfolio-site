import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FaArrowRight } from "react-icons/fa6";

const formSchema = z.object({
  fullname: z.string().trim().min(1, "Full name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(200),
  subject: z.string().trim().min(1, "Subject is required").max(150),
  body: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
  website: z.string().optional(), // honeypot
});

const ContactForm = ({ handleOnSubmit, isSubmitting }) => {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullname: "",
      email: "",
      subject: "",
      body: "",
      website: "",
    },
  });

  const onSubmit = (values) => {
    handleOnSubmit(values);
  };

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className={"mt-4 space-y-4"}
        >
          {/* Honeypot: hidden from people, bots fill it and get silently dropped */}
          <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...form.register("website")} />
          <FormField
            control={form.control}
            name="fullname"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-sm font-semibold">
                  Full Name
                </FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage className="text-[0.8rem] font-medium" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-sm font-semibold">Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="johndoe@gmail.com"
                    type="email"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-[0.8rem] font-medium" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-sm">Subject</FormLabel>
                <FormControl>
                  <Input placeholder="Enter Email Subject" {...field} />
                </FormControl>
                <FormMessage className="text-[0.8rem] font-medium" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="body"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-sm">Body</FormLabel>
                <FormControl>
                  <Textarea placeholder="Enter Email Body" {...field} />
                </FormControl>
                <FormMessage className="text-[0.8rem] font-medium" />
              </FormItem>
            )}
          />

          <div className="w-full">
            {isSubmitting ? (
              <Button disabled={true} className="w-full">
                Submitting....
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={!form.formState.isValid}
                className="w-full"
              >
                Send it 🚀
              </Button>
            )}
          </div>
        </form>
      </Form>
      <div className="flex flex-col gap-4">
        <p className="flex items-center gap-3 font-mono text-xs uppercase text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
          or
        </p>
        <a href="https://cal.com/taherdodia" target="_blank" rel="noopener noreferrer">
          <Button size="lg" variant="outline" className="w-full">
            Book a call <FaArrowRight size="14px" />
          </Button>
        </a>
      </div>
    </>
  );
};

export default ContactForm;
