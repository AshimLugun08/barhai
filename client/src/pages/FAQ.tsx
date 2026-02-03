import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/button"; // Note: Checking if accordion is available in ui/accordion.tsx instead
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Using the provided Accordion from shadcn if it exists, but I'll check directory first.
// Based on file list, it's at client/src/components/ui/accordion.tsx
import {
  Accordion as ShadcnAccordion,
  AccordionContent as ShadcnAccordionContent,
  AccordionItem as ShadcnAccordionItem,
  AccordionTrigger as ShadcnAccordionTrigger,
} from "@/components/ui/accordion";

const faqs = {
  general: [
    {
      q: "Bargahi क्या है और यह कैसे काम करता है?",
      a: "Bargahi एक डिजिटल प्लेटफ़ॉर्म है जो छात्रों को concessional travel pass देता है। Student QR pass generate करता है, conductor उसे scan करता है और fare settlement escrow system से owner तक weekly पहुँचता है।"
    },
    {
      q: "Settlement process कितना transparent है?",
      a: "Settlement escrow gateway से होता है। Owner को 90% payout मिलता है और Bargahi 10% commission लेता है। हर transaction का record portal में दिखता है।"
    },
    {
      q: "Escrow payment gateway क्यों use किया जाता है?",
      a: "Escrow gateway trust और compliance के लिए होता है। इससे पैसा सीधे owner के verified bank account में weekly जाता है और fraud risk कम होता है।"
    },
    {
      q: "Bargahi किन शहरों में available है?",
      a: "Pilot rollout Satna, Nagod और आसपास के routes पर है। Expansion district‑wise होगा।"
    }
  ],
  student: [
    {
      q: "Student pass कैसे लेना है?",
      a: "Student को Bargahi app download करना है, mobile number से WhatsApp OTP verify करना है और फिर QR pass generate होगा।"
    },
    {
      q: "Pass की validity कितनी होती है?",
      a: "Pass 3 महीने के लिए valid होता है। Renewal option app में available है।"
    },
    {
      q: "अगर QR scan fail हो जाए तो क्या करना है?",
      a: "Student को तुरंत conductor को दिखाना है और Bargahi support पर WhatsApp message भेजना है। Duplicate QR या technical issue resolve किया जाएगा।"
    },
    {
      q: "Concession percentage कितना है?",
      a: "Student को 50% concession मिलता है। बाकी 50% owner को Bargahi settlement से मिलता है।"
    },
    {
      q: "Refund policy क्या है?",
      a: "अगर student pass activate नहीं कर पाया या technical issue हुआ तो Bargahi support से refund request raise कर सकता है।"
    }
  ],
  owner: [
    {
      q: "Settlement कब और कैसे होता है?",
      a: "Settlement weekly होता है। Escrow gateway से auto payout owner के verified bank account में जाता है।"
    },
    {
      q: "Commission percentage कितना है?",
      a: "Owner को 90% payout मिलता है और Bargahi 10% commission लेता है।"
    },
    {
      q: "Profile verification के बाद details edit क्यों नहीं कर सकते?",
      a: "Verified profile fraud prevention और compliance के लिए lock हो जाती है। अगर correction चाहिए तो support ticket raise करना होगा।"
    },
    {
      q: "अगर bank details गलत हों तो correction कैसे होगा?",
      a: "Owner support ticket raise करेगा। Admin panel से correction approve होगा और फिर escrow gateway update होगा।"
    },
    {
      q: "Permit expiry alert कैसे मिलेगा?",
      a: "Portal में notification आएगा और WhatsApp alert भी भेजा जाएगा ताकि owner समय पर permit renew कर सके।"
    }
  ]
};

export default function FAQ() {
  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="container px-4 md:px-6 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-display font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-slate-600 text-lg">Find answers to common questions about Bargahi.</p>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-display font-bold mb-6 text-primary">General FAQs</h2>
            <ShadcnAccordion type="single" collapsible className="w-full space-y-4">
              {faqs.general.map((faq, i) => (
                <ShadcnAccordionItem key={i} value={`general-${i}`} className="bg-white rounded-lg border px-4">
                  <ShadcnAccordionTrigger className="text-left font-semibold hover:no-underline">{faq.q}</ShadcnAccordionTrigger>
                  <ShadcnAccordionContent className="text-slate-600 leading-relaxed pb-4">
                    {faq.a}
                  </ShadcnAccordionContent>
                </ShadcnAccordionItem>
              ))}
            </ShadcnAccordion>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold mb-6 text-primary">Student FAQs</h2>
            <ShadcnAccordion type="single" collapsible className="w-full space-y-4">
              {faqs.student.map((faq, i) => (
                <ShadcnAccordionItem key={i} value={`student-${i}`} className="bg-white rounded-lg border px-4">
                  <ShadcnAccordionTrigger className="text-left font-semibold hover:no-underline">{faq.q}</ShadcnAccordionTrigger>
                  <ShadcnAccordionContent className="text-slate-600 leading-relaxed pb-4">
                    {faq.a}
                  </ShadcnAccordionContent>
                </ShadcnAccordionItem>
              ))}
            </ShadcnAccordion>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold mb-6 text-primary">Bus Owner FAQs</h2>
            <ShadcnAccordion type="single" collapsible className="w-full space-y-4">
              {faqs.owner.map((faq, i) => (
                <ShadcnAccordionItem key={i} value={`owner-${i}`} className="bg-white rounded-lg border px-4">
                  <ShadcnAccordionTrigger className="text-left font-semibold hover:no-underline">{faq.q}</ShadcnAccordionTrigger>
                  <ShadcnAccordionContent className="text-slate-600 leading-relaxed pb-4">
                    {faq.a}
                  </ShadcnAccordionContent>
                </ShadcnAccordionItem>
              ))}
            </ShadcnAccordion>
          </section>
        </div>
      </div>
    </div>
  );
}
