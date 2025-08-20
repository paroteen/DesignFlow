import { Button } from "@/components/ui/button";
import { User, Building } from "lucide-react";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Background checks that work 
            <span className="text-brand-blue"> for people</span>, 
            not against them
          </h1>
          <p className="text-xl text-brand-gray mb-8 max-w-3xl mx-auto">
            Transform your screening process with transparent, fair, and portable background checks. 
            Give workers control while giving employers compliance and accuracy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/worker">
              <Button 
                size="lg" 
                className="bg-brand-blue text-white hover:bg-blue-800 flex items-center justify-center"
                data-testid="hero-for-workers"
              >
                <User className="mr-2" />
                For Workers
              </Button>
            </Link>
            <Link href="/employer">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-brand-blue text-brand-blue hover:bg-blue-50 flex items-center justify-center"
                data-testid="hero-for-employers"
              >
                <Building className="mr-2" />
                For Employers
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
