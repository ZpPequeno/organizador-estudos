import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title: 'Caderno — Organizador de estudos', description: 'Organize matérias, tarefas e metas de estudo no seu navegador.'};
export default function RootLayout({children}: {children: React.ReactNode}) { return <html lang="pt-BR"><body>{children}</body></html>; }
