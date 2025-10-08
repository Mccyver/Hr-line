import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Phone, 
  Building2, 
  Briefcase, 
  Calendar,
  MapPin,
  IdCard
} from "lucide-react";

const Profile = () => {
  const navigate = useNavigate();

  const profile = {
    employeeCode: "E001",
    name: "สมชาย ใจดี",
    email: "somchai@company.com",
    phone: "081-234-5678",
    department: "HR",
    position: "HR Manager",
    dateHire: "2020-01-15",
    address: "123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110",
    emergencyContact: "082-345-6789",
    initials: "สช",
  };

  const sections = [
    {
      title: "ข้อมูลส่วนตัว",
      items: [
        { icon: IdCard, label: "รหัสพนักงาน", value: profile.employeeCode },
        { icon: User, label: "ชื่อ-นามสกุล", value: profile.name },
        { icon: Mail, label: "อีเมล", value: profile.email },
        { icon: Phone, label: "เบอร์โทรศัพท์", value: profile.phone },
      ],
    },
    {
      title: "ข้อมูลการทำงาน",
      items: [
        { icon: Building2, label: "แผนก", value: profile.department },
        { icon: Briefcase, label: "ตำแหน่ง", value: profile.position },
        { 
          icon: Calendar, 
          label: "วันที่เริ่มงาน", 
          value: new Date(profile.dateHire).toLocaleDateString("th-TH", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        },
      ],
    },
    {
      title: "ข้อมูลอื่นๆ",
      items: [
        { icon: MapPin, label: "ที่อยู่", value: profile.address },
        { icon: Phone, label: "เบอร์ติดต่อฉุกเฉิน", value: profile.emergencyContact },
      ],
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
              <h1 className="text-xl font-bold text-primary-foreground">โปรไฟล์</h1>
              <p className="text-sm text-primary-foreground/80">My Profile</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Profile Header */}
        <Card className="shadow-glow mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Avatar className="w-24 h-24 bg-gradient-primary">
                <AvatarFallback className="text-primary-foreground text-3xl font-bold">
                  {profile.initials}
                </AvatarFallback>
              </Avatar>
              <div className="text-center md:text-left flex-1">
                <h2 className="text-3xl font-bold mb-2">{profile.name}</h2>
                <p className="text-lg text-muted-foreground mb-1">{profile.position}</p>
                <p className="text-muted-foreground">{profile.department}</p>
              </div>
              <Button variant="outline" size="lg">
                แก้ไขโปรไฟล์
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Profile Sections */}
        <div className="space-y-6">
          {sections.map((section, idx) => (
            <Card key={idx} className="shadow-card">
              <CardHeader>
                <CardTitle>{section.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {section.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                        <p className="font-medium">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Profile;
