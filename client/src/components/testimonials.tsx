import { Card, CardContent } from "@/components/ui/card";
import { User, Building, Users, Gavel, Heart, Truck, Star } from "lucide-react";

const testimonials = [
  {
    id: "W-2024-7721",
    role: "Rideshare Driver",
    icon: User,
    bgColor: "bg-blue-50 border-blue-200",
    iconColor: "bg-brand-blue",
    text: "Finally, a background check that actually explains what's happening. I could track my progress in real-time and when there was an error, I fixed it in 24 hours instead of weeks.",
  },
  {
    id: "E-2024-1203", 
    role: "Healthcare Staffing",
    icon: Building,
    bgColor: "bg-green-50 border-green-200",
    iconColor: "bg-brand-green",
    text: "MyFairCheck saved us from 12 false rejections last month alone. The Clean-Slate protection and error prevention gives us confidence we're hiring fairly while staying compliant.",
  },
  {
    id: "H-2024-0987",
    role: "Tech Startup",
    icon: Users,
    bgColor: "bg-yellow-50 border-yellow-200", 
    iconColor: "bg-brand-yellow",
    text: "The workflow marketplace is a game-changer. We adopted the startup screening template and it auto-updates with law changes. No more legal review costs for every policy change.",
  },
  {
    id: "C-2024-0198",
    role: "Employment Attorney",
    icon: Gavel,
    bgColor: "bg-slate-50 border-slate-200",
    iconColor: "bg-slate-600",
    text: "I contribute workflow templates to the marketplace and earn revenue while helping employers stay compliant. The auto-update feature ensures my templates always reflect current law.",
  },
  {
    id: "A-2024-0445",
    role: "Workers' Rights Org",
    icon: Heart,
    bgColor: "bg-purple-50 border-purple-200",
    iconColor: "bg-purple-600",
    text: "Finally, a background check company that puts people first. The transparency and dispute process actually work. Workers have control over their own records for the first time.",
  },
  {
    id: "E-2024-1567",
    role: "Delivery Platform",
    icon: Truck,
    bgColor: "bg-orange-50 border-orange-200",
    iconColor: "bg-orange-500",
    text: "The delivery workflow template cut our onboarding time from 5 days to 24 hours. Drivers love the transparency and we love the compliance protection. Win-win.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">What Our Users Say</h2>
          <p className="text-xl text-brand-gray">Real feedback from workers, employers, and HR teams</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className={`${testimonial.bgColor} border`}>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-12 h-12 ${testimonial.iconColor} rounded-full flex items-center justify-center`}>
                    <testimonial.icon className="text-white" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900">{testimonial.id}</h5>
                    <p className="text-sm text-brand-gray">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-slate-700 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 text-brand-yellow fill-current" />
                  ))}
                  <span className="text-sm text-brand-gray ml-2">5.0</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
