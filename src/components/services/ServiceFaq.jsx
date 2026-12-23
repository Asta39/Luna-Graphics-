const ServiceFaq = ({ title = 'Common questions', faqs }) => {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="bg-background py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-heading font-bold text-primary mb-8">{title}</h2>
        <dl className="divide-y divide-border">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-6">
              <dt className="text-lg font-semibold text-text-primary mb-2">{faq.question}</dt>
              <dd className="text-text-secondary leading-relaxed">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default ServiceFaq;
