import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, MapPin, Calendar } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Attendance = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  useState(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  });

  const handleClockIn = () => {
    toast({
      title: "บันทึกเวลาเข้างานสำเร็จ",
      description: `เวลา: ${currentTime.toLocaleTimeString("th-TH")}`,
    });
  };

  const handleClockOut = () => {
    toast({
      title: "บันทึกเวลาออกงานสำเร็จ",
      description: `เวลา: ${currentTime.toLocaleTimeString("th-TH")}`,
    });
  };

  const attendanceHistory = [
    { date: "2025-10-05", timeIn: "08:30", timeOut: "17:30", status: "ปกติ" },
    { date: "2025-10-04", timeIn: "08:25", timeOut: "17:35", status: "ปกติ" },
    { date: "2025-10-03", timeIn: "08:45", timeOut: "17:30", status: "สาย" },
    { date: "2025-10-02", timeIn: "08:30", timeOut: "17:30", status: "ปกติ" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="gradient-primary shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/dashboard")}
              className="text-primary-foreground hover:bg-white/20"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-primary-foreground">ลงเวลาเข้า-ออก</h1>
              <p className="text-sm text-primary-foreground/80">Time Attendance</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Current Time Card */}
        <Card className="shadow-glow mb-8">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <Clock className="w-16 h-16 mx-auto text-primary mb-4" />
              <div className="text-5xl font-bold mb-2">
                {currentTime.toLocaleTimeString("th-TH", { 
                  hour: "2-digit", 
                  minute: "2-digit",
                  second: "2-digit"
                })}
              </div>
              <div className="text-lg text-muted-foreground">
                {currentTime.toLocaleDateString("th-TH", { 
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 text-muted-foreground mb-6">
              <MapPin className="w-5 h-5" />
              <span>สำนักงานใหญ่, กรุงเทพฯ</span>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              <Button 
                size="lg" 
                className="h-14 text-base font-medium"
                onClick={handleClockIn}
              >
                <Clock className="w-5 h-5 mr-2" />
                เข้างาน
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="h-14 text-base font-medium"
                onClick={handleClockOut}
              >
                <Clock className="w-5 h-5 mr-2" />
                ออกงาน
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Attendance History */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              ประวัติการลงเวลา
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {attendanceHistory.map((record, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg border hover:shadow-md transition-all"
                >
                  <div>
                    <p className="font-medium mb-1">
                      {new Date(record.date).toLocaleDateString("th-TH", {
                        weekday: "short",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      เข้า: {record.timeIn} • ออก: {record.timeOut}
                    </p>
                  </div>
                  <div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        record.status === "ปกติ"
                          ? "bg-success/10 text-success"
                          : "bg-warning/10 text-warning"
                      }`}
                    >
                      {record.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Attendance;
