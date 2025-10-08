import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Calendar, FileText, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Leave = () => {
  const navigate = useNavigate();
  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "ส่งคำขอลางานสำเร็จ",
      description: "รอการอนุมัติจากหัวหน้างาน",
    });
    navigate("/dashboard");
  };

  const leaveBalance = [
    { type: "ลาพักร้อน", used: 3, total: 15, color: "primary" },
    { type: "ลาป่วย", used: 2, total: 30, color: "success" },
    { type: "ลากิจ", used: 1, total: 10, color: "warning" },
  ];

  const leaveHistory = [
    {
      type: "ลาพักร้อน",
      startDate: "2025-09-15",
      endDate: "2025-09-17",
      status: "อนุมัติ",
      days: 3,
    },
    {
      type: "ลาป่วย",
      startDate: "2025-08-20",
      endDate: "2025-08-20",
      status: "อนุมัติ",
      days: 1,
    },
    {
      type: "ลากิจ",
      startDate: "2025-08-05",
      endDate: "2025-08-05",
      status: "รออนุมัติ",
      days: 1,
    },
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
              <h1 className="text-xl font-bold text-primary-foreground">ขอลางาน</h1>
              <p className="text-sm text-primary-foreground/80">Leave Request</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {leaveBalance.map((leave, index) => (
            <Card key={index} className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">{leave.type}</h3>
                  <Calendar className={`w-5 h-5 text-${leave.color}`} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">ใช้ไป</span>
                    <span className="font-medium">{leave.used} วัน</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">คงเหลือ</span>
                    <span className="font-medium text-primary">{leave.total - leave.used} วัน</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 mt-2">
                    <div
                      className={`bg-${leave.color} h-2 rounded-full transition-all`}
                      style={{ width: `${(leave.used / leave.total) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Leave Request Form */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>ยื่นคำขอลางาน</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="leaveType">ประเภทการลา</Label>
                  <Select value={leaveType} onValueChange={setLeaveType} required>
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกประเภทการลา" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vacation">ลาพักร้อน</SelectItem>
                      <SelectItem value="sick">ลาป่วย</SelectItem>
                      <SelectItem value="personal">ลากิจ</SelectItem>
                      <SelectItem value="other">อื่นๆ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">วันที่เริ่มต้น</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">วันที่สิ้นสุด</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">เหตุผลในการลา</Label>
                  <Textarea
                    id="reason"
                    placeholder="กรุณาระบุเหตุผล..."
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    rows={4}
                    required
                  />
                </div>

                <Button type="submit" className="w-full h-11">
                  <FileText className="w-4 h-4 mr-2" />
                  ส่งคำขอ
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Leave History */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                ประวัติการลา
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaveHistory.map((record, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg border hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium">{record.type}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(record.startDate).toLocaleDateString("th-TH", {
                            day: "numeric",
                            month: "short",
                          })}
                          {" - "}
                          {new Date(record.endDate).toLocaleDateString("th-TH", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          record.status === "อนุมัติ"
                            ? "bg-success/10 text-success"
                            : record.status === "รออนุมัติ"
                            ? "bg-warning/10 text-warning"
                            : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        {record.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{record.days} วัน</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Leave;
