import { useState } from "react";
import { useLocation } from "wouter";
import { Contact } from "@/hooks/use-contacts";
import ContactSelector from "@/components/contact-selector";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Users, ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const sendMoneySchema = z.object({
  amount: z.string().min(1, "Amount is required"),
  note: z.string().optional(),
});

type SendMoneyForm = z.infer<typeof sendMoneySchema>;

export default function SendMoney() {
  const [, setLocation] = useLocation();
  const [showContactSelector, setShowContactSelector] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const form = useForm<SendMoneyForm>({
    resolver: zodResolver(sendMoneySchema),
    defaultValues: {
      amount: "",
      note: "",
    },
  });

  const handleSelectContact = (contact: Contact) => {
    setSelectedContact(contact);
    setShowContactSelector(false);
  };

  const onSubmit = (data: SendMoneyForm) => {
    if (!selectedContact) return;
    
    // Navigate to payment with contact details
    setLocation(`/payment?recipient=${encodeURIComponent(selectedContact.name)}&recipientPhone=${encodeURIComponent(selectedContact.phone)}&amount=${data.amount}&note=${encodeURIComponent(data.note || '')}&method=contact`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation("/")}
            className="p-2"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Send Money</h2>
            <p className="text-gray-500">Send money to your contacts</p>
          </div>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              Select Contact *
            </Label>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowContactSelector(true)}
              className="w-full justify-start h-auto p-4"
            >
              {selectedContact ? (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-lg">{selectedContact.avatar}</span>
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-gray-900">{selectedContact.name}</p>
                    <p className="text-sm text-gray-500">{selectedContact.phone}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-3 text-gray-500">
                  <Users className="h-5 w-5" />
                  <span>Choose a contact to send money</span>
                </div>
              )}
            </Button>
          </div>

          <div>
            <Label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
              Amount *
            </Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 font-medium">₹</span>
              </div>
              <Input
                {...form.register("amount")}
                id="amount"
                type="number"
                step="0.01"
                min="1"
                className="pl-8 text-lg font-medium"
                placeholder="0.00"
              />
            </div>
            {form.formState.errors.amount && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.amount.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-2">
              Note (Optional)
            </Label>
            <Input
              {...form.register("note")}
              id="note"
              type="text"
              placeholder="Add a note..."
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setLocation("/")}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary-dark"
              disabled={!selectedContact}
            >
              Continue
            </Button>
          </div>
        </form>
      </div>

      <ContactSelector
        isOpen={showContactSelector}
        onClose={() => setShowContactSelector(false)}
        onSelectContact={handleSelectContact}
      />
    </div>
  );
}