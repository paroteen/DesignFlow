import { CheckCircle, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <div className="flex items-center space-x-2 cursor-pointer" data-testid="logo-link">
                <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-white text-sm" />
                </div>
                <span className="text-xl font-bold">
                  <span className="text-brand-yellow">my</span>
                  <span className="text-brand-blue">faircheck</span>
                </span>
              </div>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/worker">
              <a className="text-brand-gray hover:text-brand-blue font-medium" data-testid="nav-workers">
                For Workers
              </a>
            </Link>
            <Link href="/employer">
              <a className="text-brand-gray hover:text-brand-blue font-medium" data-testid="nav-employers">
                For Employers
              </a>
            </Link>
            <Link href="/marketplace">
              <a className="text-brand-gray hover:text-brand-blue font-medium" data-testid="nav-marketplace">
                Marketplace
              </a>
            </Link>
            <Button className="bg-brand-blue text-white hover:bg-blue-800" data-testid="nav-get-started">
              Get Started
            </Button>
          </div>
          <button className="md:hidden" data-testid="mobile-menu-toggle">
            <Menu className="text-brand-gray" />
          </button>
        </div>
      </div>
    </nav>
  );
}
