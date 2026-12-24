# csp-supply-chain-demo

Mitigating Third-Party Script & Legacy CMS Compromises with CSP

When a trusted third-party script gets hijacked—or an out-of-support CMS gets compromised—traditional perimeter defenses rarely catch it. The recent supply-chain incident involving Optimizely Web (and ongoing compromises of legacy CMS platforms) highlighted a stark reality: if your browser already trusts a vendor's domain in script-src, an attacker riding inside that script runs with full access to your page.

You cannot always stop a third-party vendor from being breached, and you cannot always upgrade a legacy CMS overnight. What you can do is use Content-Security-Policy (CSP) as a virtual patch at the edge or reverse proxy to break the attacker's kill chain—specifically blocking second-stage payload fetches, eval() fallbacks, and outbound data exfiltration.

This project provides snippets of CSP mitigation against 3rd party supply chain compromise using proxy and cdn to force/replace CSP headers.

