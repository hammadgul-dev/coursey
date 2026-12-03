import LegalPage from "@/components/legal/LegalPage"
import {legalUpdated, termsSections} from "@/data/legalData"

export let metadata = {
  title: "Terms Of Service | Coursey",
  description: "The rules for using Coursey as a student or instructor.",
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms Of Service"
      intro="Please read these terms before using Coursey. They explain what you can expect from us and what we expect from you."
      updated={legalUpdated}
      sections={termsSections}
    />
  )
}
