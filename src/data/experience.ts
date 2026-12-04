export type Experience = {
  company: string;
  role: string;
  period: string;
  kind: string;
  summary: string;
};

/** Fonte: currículo de 2026 (public/CurriculoWisleyRodrigues.pdf). */
export const experiences: Experience[] = [
  {
    company: "+Fácil",
    role: "Full Stack · Back-end Java",
    period: "Nov/2026 — Atual",
    kind: "Freelancer",
    summary:
      "Loja virtual em Java 21, Spring Boot e Next.js, com Asaas, Melhor Envio, Spring Security e testes com JUnit e Testcontainers.",
  },
  {
    company: "Bit Soluções",
    role: "Desenvolvedor de Software · TOTVS Fluig",
    period: "Abr/2026 — Ago/2026",
    kind: "Contrato",
    summary:
      "Processos, workflows, formulários, widgets e datasets em Fluig, com integrações REST como a Clicksign.",
  },
  {
    company: "WeGuide",
    role: "Full Stack · Tech Lead",
    period: "Out/2024 — Dez/2025",
    kind: "Liderança técnica",
    summary:
      "Arquitetura do marketplace, JWT e cookies, PostgreSQL, Cloudinary e Pagar.me com Pix, cartão e comissões.",
  },
  {
    company: "Taurus Trading",
    role: "Full Stack",
    period: "Mar/2024 — Mai/2024",
    kind: "Freelancer",
    summary:
      "Aplicação de trading em tempo real com WebSocket e SSE, documentada em Swagger.",
  },
];

export const education = {
  title: "Tecnólogo em Sistemas para Internet",
  school: "Centro Universitário UNIESP",
  year: "Concluído em 2024",
};
