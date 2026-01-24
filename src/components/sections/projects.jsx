import { FaApple, FaArrowRight, FaGooglePlay } from "react-icons/fa6";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

const Projects = ({
  category,
  title,
  description,
  techstacks,
  status,
  link,
  playstore,
  appstore,
}) => {
  return (
    <Card className="flex grow flex-col">
      <CardHeader>
        <>
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium">{category}</p>
            <Badge variant={status} className="ml-2">
              {status === "active" ? "Active" : "Discontinued"}
            </Badge>
          </div>
          <h1 className="text-xl">{title}</h1>
        </>
      </CardHeader>

      <CardContent className="flex-1 pb-10">
        <p className="mb-4 text-sm">{description}</p>
        <div className="grid auto-rows-fr grid-cols-2 gap-2 md:grid-cols-3">
          {techstacks.map((tech, index) => (
            <Badge key={index} className="flex justify-center text-center">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-end gap-2">
        {/* Case 1: Learn More exists */}
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer">
            <Button>
              Learn More <FaArrowRight className="ml-2" size="14px" />
            </Button>
          </a>
        )}

        {/* Case 2: Store links (company / production apps) */}
        {!link && playstore && (
          <a href={playstore} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="icon">
              <FaGooglePlay size="18px" />
            </Button>
          </a>
        )}

        {!link && appstore && (
          <a href={appstore} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="icon">
              <FaApple size="18px" />
            </Button>
          </a>
        )}
      </CardFooter>
    </Card>
  );
};

export default Projects;
