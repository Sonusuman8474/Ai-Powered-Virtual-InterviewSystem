import { Interview } from "@/types";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";
import { TooltipButton } from "./tooltip-button";
import { Eye, Newspaper, Sparkles, Trash2 } from "lucide-react";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "@/config/firebase.config";
import { toast } from "sonner";

interface InterviewPinProps {
  interview: Interview;
  onMockPage?: boolean;
}

export const InterviewPin = ({
  interview,
  onMockPage = false,
}: InterviewPinProps) => {
  const navigate = useNavigate();

  // Define an array of badge styles for distinct colors
  const badgeStyles = [
    "bg-blue-100 text-blue-900 hover:bg-blue-200 hover:border-blue-300",
    "bg-green-100 text-green-900 hover:bg-green-200 hover:border-green-300",
    "bg-purple-100 text-purple-900 hover:bg-purple-200 hover:border-purple-300",
    "bg-pink-100 text-pink-900 hover:bg-pink-200 hover:border-pink-300",
    "bg-yellow-100 text-yellow-900 hover:bg-yellow-200 hover:border-yellow-300",
  ];

  const handleDelete = async () => {
    try {
      await deleteDoc(doc(db, "interviews", interview.id));
      toast("Deleted", { description: "Interview deleted successfully." });
      navigate("/generate", { replace: true });
    } catch (error) {
      console.error("Error deleting interview:", error);
      toast.error("Error", { description: "Failed to delete interview." });
    }
  };

  return (
    <Card className="p-4 rounded-md shadow-none hover:shadow-md shadow-gray-100 cursor-pointer transition-all space-y-4 bg-white">
      <CardTitle className="text-lg">{interview?.position}</CardTitle>
      <CardDescription className="text-gray-800">{interview?.description}</CardDescription>
      <div className="w-full flex items-center gap-2 flex-wrap">
        {interview?.techStack.split(",").map((word, index) => (
          <Badge
            key={index}
            variant="outline"
            className={`text-xs ${badgeStyles[index % badgeStyles.length]}`}
          >
            {word.trim()}
          </Badge>
        ))}
      </div>

      <CardFooter
        className={cn(
          "w-full flex items-center p-0",
          onMockPage ? "justify-end" : "justify-between"
        )}
      >
        <p className="text-[12px] text-muted-foreground truncate whitespace-nowrap">
          {`${new Date(interview?.createdAt.toDate()).toLocaleDateString(
            "en-US",
            { dateStyle: "long" }
          )} - ${new Date(interview?.createdAt.toDate()).toLocaleTimeString(
            "en-US",
            { timeStyle: "short" }
          )}`}
        </p>

        {!onMockPage && (
          <div className="flex items-center justify-center gap-1">
            <TooltipButton
              content="View"
              buttonVariant="ghost"
              onClick={() => {
                navigate(`/generate/${interview?.id}`, { replace: true });
              }}
              disabled={false}
              buttonClassName="hover:text-sky-500"
              icon={<Eye className="h-4 w-4" />}
              loading={false}
            />

            <TooltipButton
              content="Feedback"
              buttonVariant="ghost"
              onClick={() => {
                navigate(`/generate/feedback/${interview?.id}`, {
                  replace: true,
                });
              }}
              disabled={false}
              buttonClassName="hover:text-yellow-500"
              icon={<Newspaper className="h-4 w-4" />}
              loading={false}
            />

            <TooltipButton
              content="Start"
              buttonVariant="ghost"
              onClick={() => {
                navigate(`/generate/interview/${interview?.id}`, {
                  replace: true,
                });
              }}
              disabled={false}
              buttonClassName="hover:text-sky-500"
              icon={<Sparkles className="h-4 w-4" />}
              loading={false}
            />

            <TooltipButton
              content="Delete"
              buttonVariant="ghost"
              onClick={handleDelete}
              disabled={false}
              buttonClassName="hover:text-red-500"
              icon={<Trash2 className="h-4 w-4" />}
              loading={false}
            />
          </div>
        )}
      </CardFooter>
    </Card>
  );
};