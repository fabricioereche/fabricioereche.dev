import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { SkipLink } from './SkipLink';
import { getDictionary, routes, type Locale } from '@/lib/i18n';
import { linkAction, wrap } from '@/lib/ui';
import { Arrow } from './Atlas';

const content = {
  pt: {
    updated: 'Atualizada em novembro de 2026.',
    sections: [
      ['Quem é o responsável', ['Fabricio Eduardo Reche, consultor de tecnologia, é o controlador dos dados tratados neste site (fabricioereche.dev).']],
      ['Que dados coleto', [
        'Pelo formulário de contato: nome, e-mail, empresa (opcional), assunto e a mensagem que você escrever.',
        'Para proteger o formulário contra spam: o Cloudflare Turnstile avalia sinais técnicos do navegador, e o endereço IP é usado momentaneamente para limitar envios repetidos. Não guardo esses dados.',
        'Métricas de audiência: uso o Cloudflare Web Analytics, que conta visitas de forma agregada, sem cookies e sem identificar você.',
      ]],
      ['Para que uso', ['Exclusivamente para ler e responder o seu contato. Não envio newsletter, não vendo e não compartilho seus dados para marketing.']],
      ['Base legal', ['O seu consentimento, dado ao marcar a caixa do formulário (LGPD, art. 7º, I). Você pode retirá-lo quando quiser.']],
      ['Com quem os dados passam', [
        'Cloudflare, que hospeda o site e opera o Turnstile e as métricas.',
        'Resend, que entrega a mensagem do formulário no meu e-mail.',
        'Esses serviços podem processar dados fora do Brasil, sob as próprias políticas de privacidade e salvaguardas contratuais.',
      ]],
      ['Por quanto tempo', ['A mensagem fica na minha caixa de e-mail pelo tempo necessário para a conversa e eventuais tratativas comerciais. Você pode pedir a exclusão a qualquer momento.']],
      ['Cookies', ['Este site não usa cookies de rastreamento nem de publicidade.']],
      ['Seus direitos', ['Você pode pedir acesso, correção, exclusão ou informações sobre o tratamento dos seus dados, e revogar o consentimento. Basta escrever pelo formulário de contato indicando o pedido.']],
    ],
  },
  en: {
    updated: 'Last updated November 2026.',
    sections: [
      ['Who is responsible', ['Fabricio Eduardo Reche, technology consultant, is the controller of the data processed on this site (fabricioereche.dev).']],
      ['What I collect', [
        'Through the contact form: name, email, company (optional), subject and the message you write.',
        'To protect the form from spam: Cloudflare Turnstile checks technical browser signals, and your IP address is used briefly to limit repeated submissions. I don’t store this data.',
        'Audience metrics: I use Cloudflare Web Analytics, which counts visits in aggregate, without cookies and without identifying you.',
      ]],
      ['What I use it for', ['Only to read and reply to your message. I don’t send newsletters, and I don’t sell or share your data for marketing.']],
      ['Legal basis', ['Your consent, given by ticking the box on the form (Brazil’s LGPD, art. 7, I). You can withdraw it at any time.']],
      ['Who else handles it', [
        'Cloudflare, which hosts the site and runs Turnstile and the metrics.',
        'Resend, which delivers the form message to my inbox.',
        'These services may process data outside Brazil, under their own privacy policies and contractual safeguards.',
      ]],
      ['How long', ['The message stays in my inbox for as long as the conversation and any business dealings require. You can ask for deletion at any time.']],
      ['Cookies', ['This site uses no tracking or advertising cookies.']],
      ['Your rights', ['You can ask for access, correction, deletion or information about how your data is handled, and withdraw consent. Just send the request through the contact form.']],
    ],
  },
} as const;

export function PrivacyPage({ locale }: { locale: Locale }) {
  const D = getDictionary(locale);
  const p = content[locale];
  return (
    <>
      <SkipLink label={D.common.skip} />
      <SiteHeader
        locale={locale}
        homeHref={routes.home[locale]}
        ptHref={routes.privacy.pt}
        enHref={routes.privacy.en}
        contactHref={routes.contact[locale]}
        labels={{ mainNav: D.common.mainNav, langGroup: D.common.langGroup, openMenu: D.home.open_menu, cta: D.home.cta, backHome: D.common.backHome }}
      />
      <main id="content" className={`${wrap} pt-14 md:pt-20`}>
        <div className="max-w-[70ch] text-[17px] leading-[1.7] text-dim">
          <h1 className="display text-[clamp(42px,5vw,72px)] leading-[1.0] text-star">{D.meta.privacyTitle}</h1>
          <p className="chart-label mt-6">{p.updated}</p>
          {p.sections.map(([title, paras]) => (
            <section key={title} className="mt-12">
              <h2 className="mb-3 text-[24px] font-normal text-star [font-stretch:112%]">{title}</h2>
              {paras.length > 1 ? (
                <ul className="flex flex-col gap-2">
                  {paras.map((t) => (
                    <li key={t} className="flex items-baseline gap-3">
                      <span aria-hidden="true" className="size-1 flex-none translate-y-[-3px] rounded-full bg-gold" />
                      {t}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{paras[0]}</p>
              )}
            </section>
          ))}
          <p className="mt-12 border-t border-rule pt-6">
            <a href={routes.contact[locale]} className={linkAction}>
              {D.home.end_cta} <Arrow />
            </a>
          </p>
        </div>
      </main>
      <SiteFooter left={D.home.foot_l} privacyHref={routes.privacy[locale]} privacyLabel={D.common.privacy} />
    </>
  );
}
