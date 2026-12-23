import BaseNewsletterForm from "./BaseNewsletterForm";

export default function MatesNewsletterForm() {
  return (
    <BaseNewsletterForm
      endpoint="/api/subscribe/mates"
      buttonText="Vale"
    />
  );
}