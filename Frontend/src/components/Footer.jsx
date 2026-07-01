const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-border bg-white" id="footer">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="text-gray-text text-xs">
          © {currentYear} GuardianVault. All rights reserved. Built for
          security.
        </p>

        {/* Links */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="text-gray-text text-xs hover:text-primary transition-colors duration-200 no-underline"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-gray-text text-xs hover:text-primary transition-colors duration-200 no-underline"
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="text-gray-text text-xs hover:text-primary transition-colors duration-200 no-underline"
          >
            Security Whitepaper
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
