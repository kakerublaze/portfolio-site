"use client";

import { Badge } from "@/components/ui/badge";
import { safeUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useEffect, useState } from "react";
import { FaArrowRight, FaBook, FaCalendar } from "react-icons/fa6";

const TruncatedTitle = ({ title, maxLength = 60 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isTruncated = title.length > maxLength;
  const displayTitle = isExpanded
    ? title
    : title.slice(0, maxLength) + (isTruncated ? "..." : "");

  if (!isTruncated) {
    return <h2 className="text-xl font-bold">{title}</h2>;
  }

  return (
    <>
      <div className="hidden md:block">
        <Tooltip>
          <TooltipTrigger asChild>
            <h2 className="cursor-help text-xl font-bold">
              {title.slice(0, maxLength)}...
            </h2>
          </TooltipTrigger>
          <TooltipContent className="max-w-md bg-white dark:bg-black">
            <p>{title}</p>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="md:hidden">
        <h2
          className="cursor-pointer text-xl font-bold"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {displayTitle}
          {isTruncated && (
            <span className="ml-2 text-sm text-muted-foreground">
              {isExpanded ? "(click to collapse)" : "(click to expand)"}
            </span>
          )}
        </h2>
      </div>
    </>
  );
};

const ExpandableAbstract = ({ description }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-foreground">Abstract</h3>

      <div className="hidden md:block">
        <p className="text-base leading-relaxed">{description}</p>
      </div>

      <div className="md:hidden">
        <div className="space-y-2">
          {isExpanded ? (
            <p className="text-base leading-relaxed">{description}</p>
          ) : (
            <p className="text-base leading-relaxed">
              {description.slice(0, 120)}...
            </p>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm font-medium text-primary hover:text-primary/80"
          >
            {isExpanded ? "Show Less" : "Read More"}
          </button>
        </div>
      </div>
    </div>
  );
};

const BlogsList = ({ blogs }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="space-y-6">
        {blogs.map((item, index) => (
          <div
            key={index}
            className="border-b border-border pb-6 last:border-b-0"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex-1 space-y-3">
                <div className="space-y-2">
                  <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                    <h2 className="text-xl font-bold">{item.title}</h2>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {item.category}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    Abstract
                  </h3>
                  <p className="text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <FaBook size={12} />
                    <span>{item.journal}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaCalendar size={12} />
                    <span>{item.year}</span>
                  </div>
                  {item.collaboration && (
                    <div className="flex items-center gap-1">
                      <span>•</span>
                      <span>{item.collaboration}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.techstacks.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex-shrink-0">
                {item.status === "under-review" ? (
                  <Button
                    size="sm"
                    disabled
                    className="cursor-not-allowed opacity-50"
                  >
                    Under Review <FaArrowRight className="ml-2" size="12px" />
                  </Button>
                ) : (
                  <a href={safeUrl(item.link)} target="_blank" rel="noopener noreferrer">
                    <Button size="sm">
                      View Research{" "}
                      <FaArrowRight className="ml-2" size="12px" />
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div suppressHydrationWarning>
      <TooltipProvider>
        <div className="space-y-6">
          {blogs.map((item, index) => (
            <div
              key={index}
              className="border-b border-border pb-6 last:border-b-0"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="flex-1 space-y-3">
                  <div className="space-y-2">
                    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                      <TruncatedTitle title={item.title} />
                      <Badge
                        variant={"outline"}
                        className="-ml-0.5 w-fit md:ml-8"
                      >
                        {item.status === "under-review"
                          ? "Under Review"
                          : item.status === "active"
                            ? "Active"
                            : "Discontinued"}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {item.category}
                    </p>
                  </div>

                  <ExpandableAbstract description={item.description} />

                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <FaBook size={12} />
                      <span>{item.journal}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaCalendar size={12} />
                      <span>{item.year}</span>
                    </div>
                    {item.collaboration && (
                      <div className="flex items-center gap-1">
                        <span>•</span>
                        <span>{item.collaboration}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.techstacks.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex-shrink-0">
                  {item.status === "under-review" ? (
                    <>
                      {/* Desktop: Button with tooltip */}
                      <div className="hidden md:block">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div>
                              <Button
                                size="sm"
                                disabled
                                className="cursor-not-allowed opacity-50"
                              >
                                View Research{" "}
                                <FaArrowRight className="ml-2" size="12px" />
                              </Button>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Research is being reviewed by journal</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>

                      {/* Mobile: Button with descriptive text */}
                      <div className="md:hidden">
                        <Button
                          size="sm"
                          disabled
                          className="cursor-not-allowed opacity-50"
                        >
                          Under Review{" "}
                          <FaArrowRight className="ml-2" size="12px" />
                        </Button>
                      </div>
                    </>
                  ) : (
                    <a
                      href={safeUrl(item.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button size="sm">
                        View Research{" "}
                        <FaArrowRight className="ml-2" size="12px" />
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </TooltipProvider>
    </div>
  );
};

export default BlogsList;
