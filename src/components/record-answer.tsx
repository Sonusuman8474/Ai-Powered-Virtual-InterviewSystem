
// eslint-disable @typescript-eslint/no-unused-vars
import { useAuth } from "@clerk/clerk-react";
import {
  CircleStop,
  Loader,
  Mic,
  RefreshCw,
  Save,
  Video,
  VideoOff,
  WebcamIcon,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import WebCam from "react-webcam";
import { TooltipButton } from "./tooltip-button";
import { toast } from "sonner";
import { chatSession } from "@/scripts";
import { SaveModal } from "./save-modal";
import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { db } from "@/config/firebase.config";

interface RecordAnswerProps {
  question: { question: string; answer: string };
  isWebCam: boolean;
  setIsWebCam: (value: boolean) => void;
}

interface AIResponse {
  ratings: number;
  feedback: string;
}

export const RecordAnswer = ({
  question,
  isWebCam,
  setIsWebCam,
}: RecordAnswerProps) => {
  const [userAnswer, setUserAnswer] = useState("");
  const [interimResult, setInterimResult] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<AIResponse | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { userId } = useAuth();
  const { interviewId } = useParams();

  // Check browser support for Web Speech API
  useEffect(() => {
    const isSpeechSupported = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
    if (!isSpeechSupported) {
      toast.error("Browser Not Supported", {
        description: "Speech recognition is not supported in this browser. Please use Chrome or Edge.",
        action: {
          label: "Help",
          onClick: () => window.open("https://support.google.com/chrome/answer/2693767", "_blank"),
        },
      });
    }
  }, []);

  // Log recording state for debugging
  useEffect(() => {
    console.log("Recording state:", { isRecording, userAnswer, interimResult });
  }, [isRecording, userAnswer, interimResult]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const requestMicPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log("Microphone permission granted");
      // Test audio input
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(data);
      const hasAudio = data.some(value => value > 0);
      if (!hasAudio) {
        console.warn("No audio input detected");
        toast.warning("No Audio Detected", {
          description: "Your microphone is not detecting sound. Check if it's muted or connected.",
        });
      }
      stream.getTracks().forEach(track => track.stop()); // Clean up
    } catch (err) {
      console.error("Microphone permission denied:", err);
      toast.error("Microphone Error", {
        description: `Microphone access denied: ${err.message}. Please enable microphone permissions in your browser settings.`,
        action: {
          label: "Help",
          onClick: () => window.open("https://support.google.com/chrome/answer/2693767", "_blank"),
        },
      });
      throw err;
    }
  };

  const startRecording = async () => {
    try {
      await requestMicPermission();
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        let finalTranscript = "";
        let interimTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + " ";
          } else {
            interimTranscript += transcript;
          }
        }
        console.log("Final transcript:", finalTranscript.trim());
        console.log("Interim transcript:", interimTranscript);
        // Update userAnswer with the latest final transcript only
        if (finalTranscript) {
          setUserAnswer(finalTranscript.trim());
        }
        setInterimResult(interimTranscript || null);
        // Reset timeout on speech detection
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
          recognition.stop();
          toast.info("Recording Stopped", {
            description: "No speech detected for 10 seconds. Please try again.",
          });
        }, 10000);
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        toast.error("Speech Recognition Error", {
          description: event.error || "An error occurred with speech recognition.",
        });
        recognition.stop();
      };

      recognition.onend = () => {
        console.log("Speech recognition ended");
        setIsRecording(false);
        setInterimResult(null);
        recognitionRef.current = null;
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };

      recognition.onstart = () => {
        console.log("Speech recognition started");
      };

      recognition.start();
      recognitionRef.current = recognition;
      setIsRecording(true);
      setUserAnswer(""); // Clear previous answer
      setInterimResult(null);
      console.log("Speech-to-text started");
    } catch (error) {
      console.error("Failed to start speech-to-text:", error);
      toast.error("Recording Error", {
        description: `Could not start recording: ${error.message}`,
      });
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsRecording(false);
    setInterimResult(null);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    console.log("Speech-to-text stopped");
  };

  const recordUserAnswer = async () => {
    if (isRecording) {
      stopRecording();
      if (userAnswer?.length < 30) {
        toast.error("Error", {
          description: "Your answer should be more than 30 characters",
        });
        return;
      }
      const aiResult = await generateResult(
        question.question,
        question.answer,
        userAnswer
      );
      setAiResult(aiResult);
    } else {
      await startRecording();
    }
  };

  const cleanJsonResponse = (responseText: string) => {
    let cleanText = responseText.trim().replace(/(json|```|`)/g, "");
    try {
      return JSON.parse(cleanText);
    } catch (error) {
      throw new Error("Invalid JSON format: " + (error as Error)?.message);
    }
  };

  const generateResult = async (
    qst: string,
    qstAns: string,
    userAns: string
  ): Promise<AIResponse> => {
    setIsAiGenerating(true);
    const prompt = `
      Question: "${qst}"
      User Answer: "${userAns}"
      Correct Answer: "${qstAns}"
      Please compare the user's answer to the correct answer, and provide a rating (from 1 to 10) based on answer quality, and offer feedback for improvement.
      Return the result in JSON format with the fields "ratings" (number) and "feedback" (string).
    `;
    try {
      const aiResult = await chatSession.sendMessage(prompt);
      const parsedResult: AIResponse = cleanJsonResponse(aiResult.response.text());
      return parsedResult;
    } catch (error) {
      console.error("AI generation error:", error);
      toast.error("Error", {
        description: "An error occurred while generating feedback.",
      });
      return { ratings: 0, feedback: "Unable to generate feedback" };
    } finally {
      setIsAiGenerating(false);
    }
  };

  const recordNewAnswer = () => {
    setUserAnswer("");
    setInterimResult(null);
    stopRecording();
    startRecording();
  };

  const saveUserAnswer = async () => {
    setLoading(true);
    if (!aiResult) {
      setLoading(false);
      return;
    }
    const currentQuestion = question.question;
    try {
      const userAnswerQuery = query(
        collection(db, "userAnswers"),
        where("userId", "==", userId),
        where("question", "==", currentQuestion)
      );
      const querySnap = await getDocs(userAnswerQuery);
      if (!querySnap.empty) {
        console.log("Query Snap Size", querySnap.size);
        toast.info("Already Answered", {
          description: "You have already answered this question",
        });
      } else {
        await addDoc(collection(db, "userAnswers"), {
          mockIdRef: interviewId,
          question: question.question,
          correct_ans: question.answer,
          user_ans: userAnswer,
          feedback: aiResult.feedback,
          rating: aiResult.ratings,
          userId,
          createdAt: serverTimestamp(),
        });
        toast.success("Saved", { description: "Your answer has been saved." });
      }
      setUserAnswer("");
      stopRecording();
    } catch (error) {
      console.error("Save answer error:", error);
      toast.error("Error", {
        description: "An error occurred while saving your answer.",
      });
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-8 mt-4">
      <SaveModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={saveUserAnswer}
        loading={loading}
      />
      <div className="w-full h-[400px] md:w-96 flex flex-col items-center justify-center border p-4 bg-gray-50 rounded-md">
        {isWebCam ? (
          <WebCam
            onUserMedia={() => setIsWebCam(true)}
            onUserMediaError={() => setIsWebCam(false)}
            className="w-full h-full object-cover rounded-md"
          />
        ) : (
          <WebcamIcon className="min-w-24 min-h-24 text-muted-foreground" />
        )}
      </div>
      <div className="flex items-center justify-center gap-3">
        <TooltipButton
          content={isWebCam ? "Turn Off" : "Turn On"}
          icon={
            isWebCam ? (
              <VideoOff className="min-w-5 min-h-5" />
            ) : (
              <Video className="min-w-5 min-h-5" />
            )
          }
          onClick={() => setIsWebCam(!isWebCam)}
        />
        <TooltipButton
          content={isRecording ? "Stop Recording" : "Start Recording"}
          icon={
            isRecording ? (
              <CircleStop className="min-w-5 min-h-5" />
            ) : (
              <Mic className="min-w-5 min-h-5" />
            )
          }
          onClick={recordUserAnswer}
        />
        <TooltipButton
          content="Record Again"
          icon={<RefreshCw className="min-w-5 min-h-5" />}
          onClick={recordNewAnswer}
        />
        <TooltipButton
          content="Save Result"
          icon={
            isAiGenerating ? (
              <Loader className="min-w-5 min-h-5 animate-spin" />
            ) : (
              <Save className="min-w-5 min-h-5" />
            )
          }
          onClick={() => setOpen(true)}
          disabled={!aiResult}
        />
      </div>
      <div className="w-full mt-4 p-4 border rounded-md bg-gray-50">
        <h2 className="text-lg font-semibold">Your Answer:</h2>
        <p className="text-sm mt-2 text-gray-700 whitespace-normal">
          {userAnswer || "Start recording to see your answer here"}
        </p>
        {interimResult && (
          <p className="text-sm text-gray-500 mt-2">
            <strong>Current Speech:</strong> {interimResult}
          </p>
        )}
      </div>
    </div>
  );
};