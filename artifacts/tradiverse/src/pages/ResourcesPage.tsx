import { useLocation } from "wouter";
import { Link } from "wouter";
import { FileText, Headphones, BookOpen, ExternalLink, Youtube, Lock, Sparkles, ArrowRight } from "lucide-react";
import { resources, type ResourceType } from "@/data/resources";
import { isResourceFree } from "@/data/access";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

type IconConfig = { icon: React.ElementType; bgClass: string; label: string };

const typeConfig: Record<ResourceType, IconConfig> = {
  YouTube: { icon: Youtube, bgClass: "bg-neutral-900 text-white", label: "YouTube" },
  Blog: { icon: BookOpen, bgClass: "bg-neutral-100 text-neutral-700", label: "Blog" },
  Podcast: { icon: Headphones, bgClass: "bg-neutral-200 text-neutral-700", label: "Podcast" },
  PDF: { icon: FileText, bgClass: "bg-neutral-200 text-neutral-700", label: "PDF" },
};

const groupedTypes: ResourceType[] = ["YouTube", "Blog", "Podcast", "PDF"];

export default function ResourcesPage() {
  const { user } = useAuth();
  const [, navigate] = useLocation();

  const handleResourceClick = (resourceId: string, href?: string) => {
    const isFree = isResourceFree(resourceId);
    if (isFree || user?.isPremium) {
      if (href && href !== "#") {
        window.open(href, "_blank", "noopener noreferrer");
      }
    } else if (!user) {
      navigate("/signup");
    } else {
      navigate("/upgrade");
    }
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 text-neutral-500 text-sm font-medium mb-2">
          <FileText className="w-4 h-4" />
          <span>Learning Materials</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">Resources</h1>
        <p className="text-neutral-500 text-sm sm:text-base max-w-lg">
          A curated library of videos, podcasts, blogs, and guides to deepen your trading knowledge.
        </p>
      </div>

      {groupedTypes.map((type) => {
        const typeResources = resources.filter((r) => r.type === type);
        if (typeResources.length === 0) return null;
        const config = typeConfig[type];
        const Icon = config.icon;
        const isYouTube = type === "YouTube";

        return (
          <section key={type} className="mb-10">
            <div className="flex items-center gap-2.5 mb-4">
              <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0", config.bgClass)}>
                <Icon className="w-4 h-4" />
              </div>
              <h2 className="text-base font-semibold text-neutral-800">{config.label}s</h2>
              <span className="text-xs text-neutral-400 font-medium bg-neutral-100 rounded-full px-2.5 py-0.5">
                {typeResources.length}
              </span>
            </div>

            <div className={cn(
              "grid gap-3",
              isYouTube ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
            )}>
              {typeResources.map((resource) => {
                const isFree = isResourceFree(resource.id);
                const isAccessible = isFree || user?.isPremium;

                return (
                  <div
                    key={resource.id}
                    className={cn(
                      "bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all duration-200 flex flex-col group cursor-pointer relative overflow-hidden",
                      isAccessible ? "border-neutral-200 hover:border-neutral-300" : "border-neutral-200"
                    )}
                    onClick={() => handleResourceClick(resource.id, resource.href)}
                  >
                    {!isFree && (
                      <div className="absolute top-3 right-3 flex items-center gap-1 bg-neutral-900 text-white text-[9px] font-bold px-2 py-1 rounded-full z-10">
                        <Lock className="w-2.5 h-2.5" />
                        Premium
                      </div>
                    )}

                    {/* YouTube thumbnail area */}
                    {isYouTube && (
                      <div className={cn(
                        "h-28 flex items-center justify-center rounded-t-2xl border-b border-neutral-100 relative overflow-hidden",
                        isAccessible ? "bg-neutral-900" : "bg-neutral-100"
                      )}>
                        {isAccessible ? (
                          <>
                            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                              <div className="w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[16px] border-l-white ml-1" />
                            </div>
                            <div className="absolute bottom-2 right-3 flex items-center gap-1 text-white/60 text-[10px]">
                              <ExternalLink className="w-3 h-3" />
                              Watch on YouTube
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center gap-2">
                            <Lock className="w-6 h-6 text-neutral-400" />
                            <span className="text-xs text-neutral-400 font-medium">Premium Video</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className={cn("p-4 flex-1 flex flex-col", isYouTube ? "" : "p-5")}>
                      {!isYouTube && (
                        <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mb-3", config.bgClass)}>
                          <Icon className="w-4 h-4" />
                        </div>
                      )}

                      <div className="pr-14">
                        <h3 className={cn("font-semibold leading-snug mb-1 transition-colors", isYouTube ? "text-sm" : "text-[14px]", isAccessible ? "text-neutral-900 group-hover:text-neutral-600" : "text-neutral-700")}>
                          {resource.title}
                        </h3>
                        {resource.author && (
                          <p className="text-[10px] text-neutral-400 mb-2">{resource.author}</p>
                        )}
                      </div>

                      <p className={cn("text-neutral-500 leading-relaxed flex-1 mb-3 line-clamp-2", isYouTube ? "text-xs" : "text-sm")}>
                        {resource.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-500">
                            {resource.topic}
                          </span>
                          {resource.duration && (
                            <span className="text-[10px] text-neutral-400 font-medium">{resource.duration}</span>
                          )}
                        </div>
                        {isAccessible ? (
                          <ExternalLink className="w-3.5 h-3.5 text-neutral-300 group-hover:text-neutral-600 transition-colors" />
                        ) : (
                          <Sparkles className="w-3.5 h-3.5 text-neutral-300" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {!user?.isPremium && (
        <div className="mt-4 bg-neutral-900 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-neutral-300" />
              <p className="font-bold text-sm">Unlock premium videos, PDFs & guides</p>
            </div>
            <p className="text-neutral-400 text-xs">Deep-dive resources curated for serious traders.</p>
          </div>
          <Link
            href="/upgrade"
            className="flex-shrink-0 flex items-center gap-2 bg-white text-neutral-900 font-bold text-sm rounded-xl px-5 py-2.5 hover:bg-neutral-100 transition-colors"
          >
            View Plans <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
