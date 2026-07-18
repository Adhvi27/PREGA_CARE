const faqData = [
  {
    question: 'Can I eat papaya during pregnancy?',
    answer:
      'This is a common question. The safest experience is to search the library for similar topics and use the doctor consultation option if your case feels personal or uncertain.',
    tag: 'Nutrition',
  },
  {
    question: 'Is mild cramping normal in the second trimester?',
    answer:
      'Mild cramping can be part of pregnancy, but the app helps you log it and share a clear summary with your clinician instead of trying to diagnose it yourself.',
    tag: 'Symptoms',
  },
  {
    question: 'How can I track postpartum recovery after birth?',
    answer:
      'Use the follow-up timeline to note energy, mood, sleep, and recovery patterns so you can talk about them clearly with your care team.',
    tag: 'Postpartum',
  },
  {
    question: 'What should I do if my mood feels low for several days?',
    answer:
      'The app can help surface recurring patterns and encourage a supportive conversation with a doctor or counselor, while keeping the experience private and gentle.',
    tag: 'Mental health',
  },
  {
    question: 'Can I use this app to prepare before a doctor visit?',
    answer:
      'Yes. One of the main benefits is that your logs and summaries are ready to share, making visits more focused and less stressful.',
    tag: 'Follow-up',
  },
];

const faqList = document.getElementById('faq-list');
const searchInput = document.getElementById('faq-search');
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

function renderFaqs(items) {
  if (!faqList) return;

  if (!items.length) {
    faqList.innerHTML = '<div class="faq-item"><h4>No results yet</h4><p>Try a broader term like sleep, nutrition, or doctor.</p></div>';
    return;
  }

  faqList.innerHTML = items
    .map(
      (item) => `
        <article class="faq-item">
          <h4>${item.question}</h4>
          <p>${item.answer}</p>
          <p style="margin-top:0.35rem; font-size:0.9rem; color:#7c4dff; font-weight:600;">${item.tag}</p>
        </article>
      `
    )
    .join('');
}

function filterFaqs() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = faqData.filter((item) => {
    const haystack = `${item.question} ${item.answer} ${item.tag}`.toLowerCase();
    return haystack.includes(term);
  });
  renderFaqs(filtered);
}

if (searchInput) {
  searchInput.addEventListener('input', filterFaqs);
}

renderFaqs(faqData);
