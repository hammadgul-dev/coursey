import LegalPage from "@/components/legal/LegalPage"
import {legalUpdated, privacySections} from "@/data/legalData"

export let metadata = {
  title: "Privacy Policy | Coursey",
  description: "How Coursey collects, uses and protects your information.",
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains what information Coursey collects, why we collect it, and how we keep it safe."
      updated={legalUpdated}
      sections={privacySections}
    />
  )
}
