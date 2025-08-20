import { CheckCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
                <CheckCircle className="text-white text-sm" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-brand-yellow">my</span>
                <span className="text-white">faircheck</span>
              </span>
            </div>
            <p className="text-slate-300 mb-4">
              Background checks that work for people, not against them.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-white transition" data-testid="footer-twitter">
                Twitter
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition" data-testid="footer-linkedin">
                LinkedIn
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition" data-testid="footer-github">
                GitHub
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">For Workers</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-check-status">Check Your Status</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-dispute-error">Dispute an Error</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-get-fairpass">Get MyFairPass</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-worker-rights">Worker Rights</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">For Employers</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-start-screening">Start Screening</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-browse-templates">Browse Templates</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-compliance-tools">Compliance Tools</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-api-access">API Access</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-help-center">Help Center</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-contact">Contact Us</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-privacy">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition" data-testid="footer-terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              © 2024 MyFairCheck. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span className="text-slate-400 text-sm">✅ FCRA Compliant</span>
              <span className="text-slate-400 text-sm">⚖️ Clean-Slate Certified</span>
              <span className="text-slate-400 text-sm">🔐 SOC 2 Secured</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
