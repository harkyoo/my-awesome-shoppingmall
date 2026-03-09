import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | MAISON",
  description: "MAISON 연락처 및 고객센터 안내",
};

export default function ContactPage() {
  return (
    <main>
      <Navigation />
      <div className="min-h-screen pt-24 pb-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <header className="mb-12 text-center">
            <h1 className="font-serif text-4xl font-semibold tracking-wide text-foreground md:text-5xl">
              Contact
            </h1>
            <p className="mt-4 text-muted-foreground">
              MAISON과 소통해 주셔서 감사합니다. 아래 연락처로 편하게 문의해 주세요.
            </p>
          </header>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MapPin className="size-5 text-muted-foreground" />
                  주소
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 text-muted-foreground">
                <p className="font-medium text-foreground">(주) 메종 MAISON</p>
                <p>서울특별시 강남구 압구정로 123 메종타워 5층</p>
                <p className="text-sm">우편번호: 06034</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Phone className="size-5 text-muted-foreground" />
                  대표 연락처
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 text-muted-foreground">
                <p>대표전화: 02-1234-5678</p>
                <p>고객센터: 1588-1234</p>
                <p className="text-sm">평일 09:00–18:00 (점심 12:00–13:00)</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Mail className="size-5 text-muted-foreground" />
                  이메일
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 text-muted-foreground">
                <p>일반 문의: contact@maison.example.com</p>
                <p>제휴 문의: partnership@maison.example.com</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="size-5 text-muted-foreground" />
                  방문 및 운영 시간
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 text-muted-foreground">
                <p>쇼룸: 화–일 11:00–20:00 (월요일 휴무)</p>
                <p>본사: 평일 09:00–18:00</p>
                <p className="text-sm mt-2">방문 전 전화 예약을 권장드립니다.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
