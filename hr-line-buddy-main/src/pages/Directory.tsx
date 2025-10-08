import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, Search, Users, Mail, Phone, Building2 } from "lucide-react";

const Directory = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const employees = [
    {
      id: "E001",
      name: "สมชาย ใจดี",
      position: "HR Manager",
      department: "HR",
      email: "somchai@company.com",
      phone: "081-234-5678",
      initials: "สช",
    },
    {
      id: "E002",
      name: "กฤษณา นะคะ",
      position: "Senior Developer",
      department: "IT",
      email: "suda@company.com",
      phone: "082-345-6789",
      initials: "สร",
    },
    {
      id: "E003",
      name: "วิชัย มานะดี",
      position: "Sales Manager",
      department: "Sales",
      email: "vichai@company.com",
      phone: "083-456-7890",
      initials: "วม",
    },
    {
      id: "E004",
      name: "นิดา สวยงาม",
      position: "Marketing Specialist",
      department: "Marketing",
      email: "nida@company.com",
      phone: "084-567-8901",
      initials: "นส",
    },
    {
      id: "E005",
      name: "ประเสริฐ ขยัน",
      position: "Accountant",
      department: "Finance",
      email: "prasert@company.com",
      phone: "085-678-9012",
      initials: "ปข",
    },
    {
      id: "E006",
      name: "มาลี สุขใจ",
      position: "Customer Service",
      department: "Support",
      email: "malee@company.com",
      phone: "086-789-0123",
      initials: "มส",
    },
  ];

  const filteredEmployees = employees.filter(
    (employee) =>
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const departments = [...new Set(employees.map((e) => e.department))];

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
              <h1 className="text-xl font-bold text-primary-foreground">รายชื่อพนักงาน</h1>
              <p className="text-sm text-primary-foreground/80">Employee Directory</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-xl">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">จำนวนพนักงาน</p>
                  <p className="text-2xl font-bold">{employees.length} คน</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-secondary/10 p-3 rounded-xl">
                  <Building2 className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">แผนก</p>
                  <p className="text-2xl font-bold">{departments.length} แผนก</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-success/10 p-3 rounded-xl">
                  <Users className="w-6 h-6 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">มาทำงานวันนี้</p>
                  <p className="text-2xl font-bold">{employees.length} คน</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="shadow-card mb-6">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="ค้นหาพนักงาน, แผนก, ตำแหน่ง..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
          </CardContent>
        </Card>

        {/* Employee List */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>รายชื่อพนักงานทั้งหมด ({filteredEmployees.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEmployees.map((employee) => (
                <Card key={employee.id} className="hover:shadow-md transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12 bg-gradient-primary">
                        <AvatarFallback className="text-primary-foreground font-semibold">
                          {employee.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-1 truncate">{employee.name}</h3>
                        <p className="text-sm text-muted-foreground mb-1 truncate">
                          {employee.position}
                        </p>
                        <p className="text-xs text-muted-foreground mb-3">
                          {employee.department} • {employee.id}
                        </p>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                            <span className="truncate text-muted-foreground">{employee.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                            <span className="text-muted-foreground">{employee.phone}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredEmployees.length === 0 && (
              <div className="text-center py-12">
                <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">ไม่พบข้อมูลพนักงาน</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Directory;
