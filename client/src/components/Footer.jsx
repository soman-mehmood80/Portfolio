import { ArrowUp, Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function Footer({ profile }) {
  const socials = [
    { url: profile?.github, Icon: Github, label: 'GitHub' },
    { url: profile?.linkedin, Icon: Linkedin, label: 'LinkedIn' },
    { url: profile?.twitter, Icon: Twitter, label: 'Twitter' },
    { url: profile?.email && `mailto:${profile.email}`, Icon: Mail, label: 'Email' },
  ].filter((item) => item.url);

  return (
    <footer className="footer">
      <div className="container footer-top">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-line" /> Let&apos;s connect
          </span>
          <h2 className="footer-title">
            Have an idea? <span className="gradient-text">Let&apos;s build it.</span>
          </h2>
        </div>
        <a className="footer-mail" href={`mailto:${profile?.email || 'muhammadsoman757@gmail.com'}`}>
          {profile?.email || 'muhammadsoman757@gmail.com'} <ArrowUp size={17} />
        </a>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {profile?.name || 'Muhammad Soman'}. All rights reserved.</span>
        <div className="footer-socials">
          {socials.map(({ url, Icon, label }) => (
            <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}>
              <Icon size={18} />
            </a>
          ))}
        </div>
        <span className="footer-built">Designed &amp; developed with care</span>
      </div>
    </footer>
  );
}
