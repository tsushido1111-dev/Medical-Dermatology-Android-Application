import React, { useMemo, useState } from "react";
import {
  View, Text, ScrollView, TextInput, Pressable, StyleSheet, Switch,
  Alert, KeyboardAvoidingView, Platform
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius } from "../constants/theme";
import { doctors } from "../data/doctors";
import { Appointment, Doctor, NoticeSettings } from "../types";
import Avatar from "../components/Avatar";
import AppButton from "../components/AppButton";
import SectionTitle from "../components/SectionTitle";

type Tab = "Главная" | "Врачи" | "Записи" | "Профиль";
type Page = "tab" | "doctor" | "booking" | "payment" | "notifications" | "settings" | "editProfile";

const initialSettings: NoticeSettings = {
  appointment: true, reminders: true, promotions: false, news: false,
  sound: true, vibration: true, email: false, push: true
};

const money = (n: number) => `${n.toLocaleString("ru-RU")} ₸`;
const dates = ["12 ноября, среда", "13 ноября, четверг", "14 ноября, пятница", "15 ноября, суббота"];
const times = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

export default function HomeScreen() {
  const [tab, setTab] = useState<Tab>("Главная");
  const [page, setPage] = useState<Page>("tab");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor>(doctors[0]);
  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [selectedTime, setSelectedTime] = useState(times[2]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Все");
  const [appointments, setAppointments] = useState<Appointment[]>([
    { id: "A-1024", doctorId: "1", doctorName: doctors[0].name, specialty: doctors[0].specialty, date: "14 ноября, пятница", time: "12:30", price: 8500, service: "Консультация", status: "Подтверждена" }
  ]);
  const [settings, setSettings] = useState<NoticeSettings>(initialSettings);
  const [fullName, setFullName] = useState("Александр Иванов");
  const [phone, setPhone] = useState("+7 700 123 45 67");
  const [email, setEmail] = useState("alex@example.com");
  const [paymentMethod, setPaymentMethod] = useState("Банковская карта");
  const [paid, setPaid] = useState(false);

  const filteredDoctors = useMemo(() => doctors.filter(d =>
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase())) &&
    (filter === "Все" || d.specialty.includes(filter))
  ), [search, filter]);

  const goTab = (next: Tab) => { setTab(next); setPage("tab"); };
  const openDoctor = (doctor: Doctor) => { setSelectedDoctor(doctor); setPage("doctor"); };
  const beginBooking = (doctor: Doctor) => {
    setSelectedDoctor(doctor); setSelectedDate(dates[0]); setSelectedTime(times[2]); setPage("booking");
  };
  const createAppointment = () => {
    const item: Appointment = {
      id: `A-${Math.floor(1000 + Math.random() * 9000)}`,
      doctorId: selectedDoctor.id, doctorName: selectedDoctor.name,
      specialty: selectedDoctor.specialty, date: selectedDate,
      time: selectedTime, price: selectedDoctor.price, service: "Консультация", status: "Подтверждена"
    };
    setAppointments(prev => [item, ...prev]);
    setPaid(true);
    setPage("payment");
  };
  const confirmPayment = () => {
    setPaid(false);
    setPage("tab");
    setTab("Записи");
    Alert.alert("Оплата подтверждена", "Демонстрационная оплата успешно выполнена. Реальные деньги не списывались.");
  };
  const cancelAppointment = (id: string) => {
    Alert.alert("Отменить запись?", "Вы действительно хотите отменить эту запись?", [
      { text: "Оставить", style: "cancel" },
      { text: "Отменить запись", style: "destructive", onPress: () => setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: "Отменена" } : a)) }
    ]);
  };

  const Header = ({ title, back = false, right }: { title: string; back?: boolean; right?: string }) => (
    <View style={styles.header}>
      {back ? <Pressable onPress={() => setPage("tab")} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable> : null}
      <Text style={styles.headerTitle}>{title}</Text>
      {right ? <Text style={styles.headerRight}>{right}</Text> : <View style={{ width: 28 }} />}
    </View>
  );

  const DoctorCard = ({ doctor }: { doctor: Doctor }) => (
    <Pressable style={styles.doctorCard} onPress={() => openDoctor(doctor)}>
      <Avatar initials={doctor.initials} color={doctor.color} size={62} />
      <View style={{ flex: 1, marginLeft: 13 }}>
        <Text style={styles.doctorName}>{doctor.name}</Text>
        <Text style={styles.muted}>{doctor.specialty} · {doctor.experience}</Text>
        <View style={styles.ratingLine}><Text style={styles.star}>★</Text><Text style={styles.rating}>{doctor.rating}</Text><Text style={styles.muted}> ({doctor.reviews} отзывов)</Text></View>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );

  const HomeTab = () => (
    <>
      <View style={styles.greetingRow}>
        <View><Text style={styles.eyebrow}>МЕДИЦИНСКИЙ ЦЕНТР</Text><Text style={styles.greeting}>Здравствуйте, {fullName.split(" ")[0]}!</Text><Text style={styles.muted}>Позаботьтесь о здоровье кожи</Text></View>
        <Pressable onPress={() => setPage("notifications")} style={styles.bell}><Text style={{ fontSize: 21 }}>♧</Text><View style={styles.bellDot} /></Pressable>
      </View>
      <View style={styles.hero}>
        <View style={{ flex: 1 }}>
          <Text style={styles.heroSmall}>ЗДОРОВАЯ КОЖА —{'\n'}ВАША УВЕРЕННОСТЬ</Text>
          <Text style={styles.heroTitle}>Профессиональная{'\n'}забота о вашей коже</Text>
          <Pressable onPress={() => goTab("Врачи")} style={styles.heroButton}><Text style={styles.heroButtonText}>Выбрать врача  →</Text></Pressable>
        </View>
        <View style={styles.heroArt}><Text style={{ fontSize: 42 }}>✚</Text><Text style={{ fontSize: 27 }}>✧</Text></View>
      </View>
      <View style={styles.quickGrid}>
        <Pressable style={styles.quickCard} onPress={() => goTab("Врачи")}><Text style={styles.quickIcon}>♙</Text><Text style={styles.quickTitle}>Наши врачи</Text><Text style={styles.quickSub}>Специалисты</Text></Pressable>
        <Pressable style={styles.quickCard} onPress={() => goTab("Записи")}><Text style={styles.quickIcon}>▦</Text><Text style={styles.quickTitle}>Мои записи</Text><Text style={styles.quickSub}>Ваши приёмы</Text></Pressable>
        <Pressable style={styles.quickCard} onPress={() => setPage("booking")}><Text style={styles.quickIcon}>＋</Text><Text style={styles.quickTitle}>Записаться</Text><Text style={styles.quickSub}>Выбрать время</Text></Pressable>
      </View>
      <SectionTitle title="Популярные специалисты" action="Все врачи" onAction={() => goTab("Врачи")} />
      {doctors.slice(0, 2).map(d => <DoctorCard key={d.id} doctor={d} />)}
      <View style={styles.infoBanner}><Text style={styles.infoIcon}>♡</Text><View style={{ flex: 1 }}><Text style={styles.infoTitle}>Не откладывайте заботу о себе</Text><Text style={styles.infoText}>Запишитесь на консультацию и получите индивидуальные рекомендации.</Text></View></View>
    </>
  );

  const DoctorsTab = () => (
    <>
      <Text style={styles.pageLead}>Найдите своего специалиста</Text>
      <View style={styles.searchBox}><Text style={styles.searchIcon}>⌕</Text><TextInput value={search} onChangeText={setSearch} placeholder="Имя врача или специализация" placeholderTextColor={colors.muted} style={styles.searchInput} /></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
        {["Все", "Врач-дерматолог", "Дерматовенеролог", "Детский", "Косметолог"].map(f => <Pressable key={f} onPress={() => setFilter(f)} style={[styles.chip, filter === f && styles.chipActive]}><Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f}</Text></Pressable>)}
      </ScrollView>
      <SectionTitle title={`Специалисты (${filteredDoctors.length})`} />
      {filteredDoctors.map(d => <DoctorCard key={d.id} doctor={d} />)}
      {filteredDoctors.length === 0 ? <Text style={styles.empty}>Ничего не найдено. Попробуйте изменить запрос.</Text> : null}
    </>
  );

  const BookingsTab = () => (
    <>
      <Text style={styles.pageLead}>Все ваши запланированные приёмы</Text>
      {appointments.length === 0 ? <View style={styles.emptyCard}><Text style={styles.emptyIcon}>▦</Text><Text style={styles.cardTitle}>У вас пока нет записей</Text><Text style={styles.muted}>Выберите специалиста и запишитесь на консультацию.</Text><AppButton title="Выбрать врача" onPress={() => goTab("Врачи")} style={{ marginTop: 16 }} /></View> :
        appointments.map(a => <View key={a.id} style={styles.appointmentCard}>
          <View style={styles.appointmentTop}><Text style={styles.eyebrow}>ЗАПИСЬ № {a.id}</Text><Text style={[styles.status, a.status === "Отменена" && styles.statusCancelled]}>{a.status}</Text></View>
          <Text style={styles.cardTitle}>{a.doctorName}</Text><Text style={styles.muted}>{a.specialty}</Text>
          <View style={styles.appointmentMeta}><Text style={styles.metaText}>▦  {a.date}</Text><Text style={styles.metaText}>◷  {a.time}</Text></View>
          <View style={styles.appointmentBottom}><Text style={styles.price}>{money(a.price)}</Text>{a.status !== "Отменена" ? <Pressable onPress={() => cancelAppointment(a.id)}><Text style={styles.cancelText}>Отменить</Text></Pressable> : null}</View>
        </View>)
      }
      <AppButton title="Записаться к врачу" onPress={() => goTab("Врачи")} variant="outline" style={{ marginTop: 8 }} />
    </>
  );

  const ProfileTab = () => (
    <>
      <View style={styles.profileHero}><Avatar initials={fullName.split(" ").slice(0,2).map(s => s[0]).join("")} size={76} color="#DCEFEB" /><Text style={styles.profileName}>{fullName}</Text><Text style={styles.muted}>{phone}</Text><Pressable onPress={() => setPage("editProfile")}><Text style={styles.editLink}>Редактировать профиль</Text></Pressable></View>
      <View style={styles.menuCard}>
        <MenuRow icon="▦" title="Мои записи" subtitle="История и предстоящие приёмы" onPress={() => goTab("Записи")} />
        <MenuRow icon="♧" title="Уведомления" subtitle="Настройте напоминания" onPress={() => setPage("notifications")} />
        <MenuRow icon="⚙" title="Настройки" subtitle="Параметры приложения" onPress={() => setPage("settings")} />
        <MenuRow icon="ⓘ" title="О приложении" subtitle="Medical Dermatology · версия 2.0" onPress={() => Alert.alert("Medical Dermatology", "Приложение для поиска дерматологов и записи на консультацию.")} last />
      </View>
      <AppButton title="Выйти из профиля" variant="outline" onPress={() => Alert.alert("Выход", "Демонстрационный профиль не подключён к серверу.")} style={{ marginTop: 18 }} />
    </>
  );

  const MenuRow = ({ icon, title, subtitle, onPress, last }: { icon: string; title: string; subtitle: string; onPress: () => void; last?: boolean }) => (
    <Pressable onPress={onPress} style={[styles.menuRow, !last && styles.menuBorder]}><View style={styles.menuIcon}><Text style={{ color: colors.primary, fontSize: 20 }}>{icon}</Text></View><View style={{ flex: 1 }}><Text style={styles.menuTitle}>{title}</Text><Text style={styles.muted}>{subtitle}</Text></View><Text style={styles.chevron}>›</Text></Pressable>
  );

  const DoctorDetails = () => (
    <>
      <Header title="Профиль врача" back />
      <View style={styles.detailHero}><Avatar initials={selectedDoctor.initials} color={selectedDoctor.color} size={100} /><Text style={styles.detailName}>{selectedDoctor.name}</Text><Text style={styles.muted}>{selectedDoctor.specialty}</Text><View style={styles.detailStats}><Text style={styles.statPill}>★ {selectedDoctor.rating} · {selectedDoctor.reviews} отзывов</Text><Text style={styles.statPill}>{selectedDoctor.experience}</Text></View></View>
      <View style={styles.contentCard}><Text style={styles.cardTitle}>О специалисте</Text><Text style={styles.bodyText}>{selectedDoctor.about}</Text><View style={styles.divider} /><Text style={styles.cardTitle}>Стоимость консультации</Text><Text style={styles.price}>{money(selectedDoctor.price)}</Text><Text style={styles.muted}>Первичный приём · 30–45 минут</Text></View>
      <View style={styles.bottomAction}><AppButton title="Записаться на приём" onPress={() => beginBooking(selectedDoctor)} /></View>
    </>
  );

  const BookingPage = () => (
    <>
      <Header title="Запись на приём" back />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        <View style={styles.selectedDoctor}><Avatar initials={selectedDoctor.initials} color={selectedDoctor.color} size={54} /><View style={{ flex: 1, marginLeft: 12 }}><Text style={styles.doctorName}>{selectedDoctor.name}</Text><Text style={styles.muted}>{selectedDoctor.specialty}</Text></View><Text style={styles.priceSmall}>{money(selectedDoctor.price)}</Text></View>
        <SectionTitle title="Выберите дату" />
        {dates.map((d, i) => <Pressable key={d} onPress={() => setSelectedDate(d)} style={[styles.optionRow, selectedDate === d && styles.optionSelected]}><Text style={styles.optionText}>{d}</Text><Text style={styles.radio}>{selectedDate === d ? "●" : "○"}</Text></Pressable>)}
        <SectionTitle title="Свободное время" />
        <View style={styles.timeGrid}>{times.map(t => <Pressable key={t} onPress={() => setSelectedTime(t)} style={[styles.timeChip, selectedTime === t && styles.timeChipActive]}><Text style={[styles.timeText, selectedTime === t && styles.timeTextActive]}>{t}</Text></Pressable>)}</View>
        <View style={styles.summary}><Text style={styles.cardTitle}>Детали записи</Text><View style={styles.summaryRow}><Text style={styles.muted}>Дата и время</Text><Text style={styles.summaryValue}>{selectedDate}, {selectedTime}</Text></View><View style={styles.summaryRow}><Text style={styles.muted}>Консультация</Text><Text style={styles.summaryValue}>{money(selectedDoctor.price)}</Text></View><View style={styles.divider} /><View style={styles.summaryRow}><Text style={styles.cardTitle}>Итого</Text><Text style={styles.price}>{money(selectedDoctor.price)}</Text></View></View>
      </ScrollView>
      <View style={styles.bottomAction}><AppButton title="Перейти к оплате" onPress={() => { setPaid(false); setPage("payment"); }} /></View>
    </>
  );

  const PaymentPage = () => (
    <>
      <Header title="Оплата консультации" back />
      <View style={styles.paymentIntro}><View style={styles.paymentIcon}><Text style={{ fontSize: 30 }}>✓</Text></View><Text style={styles.detailName}>Подтверждение записи</Text><Text style={styles.muted}>Проверьте данные перед завершением</Text></View>
      <View style={styles.contentCard}><Text style={styles.cardTitle}>Ваш приём</Text><Text style={styles.doctorName}>{selectedDoctor.name}</Text><Text style={styles.muted}>{selectedDate} · {selectedTime}</Text><View style={styles.divider} /><Text style={styles.cardTitle}>Способ оплаты</Text>{["Банковская карта", "Оплата в клинике"].map(m => <Pressable key={m} onPress={() => setPaymentMethod(m)} style={styles.optionRow}><Text style={styles.optionText}>{m}</Text><Text style={styles.radio}>{paymentMethod === m ? "●" : "○"}</Text></Pressable>)}<View style={styles.divider} /><View style={styles.summaryRow}><Text style={styles.cardTitle}>К оплате</Text><Text style={styles.price}>{money(selectedDoctor.price)}</Text></View><Text style={styles.tinyNote}>Демонстрационный режим: реальные платежи не выполняются.</Text></View>
      <View style={styles.bottomAction}><AppButton title="Подтвердить и оплатить" onPress={createAppointment} /></View>
    </>
  );

  const NotificationsPage = () => {
    const update = (key: keyof NoticeSettings, value: boolean) => setSettings(prev => ({ ...prev, [key]: value }));
    const row = (key: keyof NoticeSettings, title: string, subtitle: string) => <View key={key} style={styles.switchRow}><View style={{ flex: 1, paddingRight: 12 }}><Text style={styles.menuTitle}>{title}</Text><Text style={styles.muted}>{subtitle}</Text></View><Switch value={settings[key]} onValueChange={v => update(key, v)} trackColor={{ false: "#D8E0E4", true: "#9BCDC7" }} thumbColor={settings[key] ? colors.primary : "#FFFFFF"} /></View>;
    return <><Header title="Уведомления" back /><Text style={styles.pageLead}>Выберите, какие уведомления вы хотите получать. Каждый параметр управляется отдельно.</Text><View style={styles.contentCard}><Text style={styles.cardTitle}>Уведомления приложения</Text>{row("appointment", "Записи на приём", "Подтверждение и изменения записи")}{row("reminders", "Напоминания", "Напоминание о предстоящем визите")}{row("promotions", "Акции и предложения", "Специальные предложения клиники")}{row("news", "Новости клиники", "Новости и полезные материалы")}</View><View style={styles.contentCard}><Text style={styles.cardTitle}>Способ уведомления</Text>{row("push", "Push-уведомления", "Уведомления на устройстве")}{row("email", "Электронная почта", "Сообщения на вашу почту")}</View><View style={styles.contentCard}><Text style={styles.cardTitle}>Звук и вибрация</Text>{row("sound", "Звук", "Звуковое сопровождение уведомлений")}{row("vibration", "Вибрация", "Вибрация при получении уведомления")}</View><AppButton title="Сохранить настройки" onPress={() => { setPage("tab"); setTab("Профиль"); Alert.alert("Сохранено", "Настройки уведомлений обновлены."); }} /></>;
  };

  const SettingsPage = () => (
    <><Header title="Настройки" back /><View style={styles.menuCard}><MenuRow icon="♧" title="Уведомления" subtitle="Звук, вибрация и напоминания" onPress={() => setPage("notifications")} /><MenuRow icon="🌐" title="Язык" subtitle="Русский" onPress={() => Alert.alert("Язык приложения", "Сейчас доступен русский язык.")} /><MenuRow icon="🔒" title="Конфиденциальность" subtitle="Данные и безопасность" onPress={() => Alert.alert("Конфиденциальность", "Демонстрационная версия не отправляет ваши данные на сервер.")} last /></View><View style={styles.contentCard}><Text style={styles.cardTitle}>О приложении</Text><Text style={styles.bodyText}>Medical Dermatology — приложение для выбора специалиста, записи на консультацию и управления приёмами.</Text><Text style={styles.muted}>Версия 2.0.0</Text></View></>
  );

  const EditProfilePage = () => (
    <><Header title="Мой профиль" back /><KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}><View style={styles.contentCard}><Text style={styles.inputLabel}>ФИО</Text><TextInput value={fullName} onChangeText={setFullName} style={styles.input} /><Text style={styles.inputLabel}>Телефон</Text><TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.input} /><Text style={styles.inputLabel}>Электронная почта</Text><TextInput value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" style={styles.input} /><AppButton title="Сохранить изменения" onPress={() => { setPage("tab"); setTab("Профиль"); Alert.alert("Готово", "Данные профиля обновлены."); }} style={{ marginTop: 16 }} /></View></KeyboardAvoidingView></>
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={{ flex: 1 }}>
        {page === "tab" ? <>
          <View style={styles.topBrand}><View style={styles.brandMark}><Text style={{ color: "#FFF", fontWeight: "900" }}>+</Text></View><Text style={styles.brandName}>derma<Text style={{ color: colors.primary }}>care</Text></Text><Text style={styles.brandCity}>АЛМАТЫ</Text></View>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.pageContent}>
            {tab === "Главная" ? <HomeTab /> : tab === "Врачи" ? <DoctorsTab /> : tab === "Записи" ? <BookingsTab /> : <ProfileTab />}
          </ScrollView>
          <View style={styles.tabBar}>
            {(["Главная", "Врачи", "Записи", "Профиль"] as Tab[]).map((t, i) => <Pressable key={t} onPress={() => goTab(t)} style={styles.tabItem}><Text style={[styles.tabIcon, tab === t && styles.tabIconActive]}>{["⌂", "♙", "▦", "○"][i]}</Text><Text style={[styles.tabLabel, tab === t && styles.tabLabelActive]}>{t}</Text></Pressable>)}
          </View>
        </> : <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.detailPage}>
          {page === "doctor" ? <DoctorDetails /> : page === "booking" ? <BookingPage /> : page === "payment" ? <PaymentPage /> : page === "notifications" ? <NotificationsPage /> : page === "settings" ? <SettingsPage /> : <EditProfilePage />}
        </ScrollView>}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  topBrand: { height: 58, paddingHorizontal: 22, flexDirection: "row", alignItems: "center", backgroundColor: colors.background },
  brandMark: { width: 30, height: 30, borderRadius: 10, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" },
  brandName: { marginLeft: 9, color: colors.ink, fontSize: 19, fontWeight: "900", letterSpacing: -0.5 },
  brandCity: { marginLeft: "auto", color: colors.muted, fontSize: 9, letterSpacing: 2, fontWeight: "800" },
  pageContent: { paddingHorizontal: 20, paddingBottom: 28 },
  greetingRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 12, marginBottom: 18 },
  eyebrow: { color: colors.primary, fontSize: 9, letterSpacing: 1.6, fontWeight: "900", marginBottom: 6 },
  greeting: { fontSize: 24, fontWeight: "900", color: colors.ink, letterSpacing: -0.7 },
  muted: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  bell: { width: 46, height: 46, borderRadius: 16, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" },
  bellDot: { position: "absolute", right: 11, top: 10, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.coral },
  hero: { backgroundColor: "#DCEFEB", borderRadius: 25, padding: 20, minHeight: 190, flexDirection: "row", overflow: "hidden", marginBottom: 18 },
  heroSmall: { color: colors.primaryDark, fontSize: 9, letterSpacing: 1.4, fontWeight: "900", lineHeight: 15 },
  heroTitle: { color: "#174C49", fontSize: 19, lineHeight: 25, fontWeight: "900", marginTop: 8 },
  heroButton: { backgroundColor: colors.primary, paddingHorizontal: 13, paddingVertical: 10, borderRadius: 12, alignSelf: "flex-start", marginTop: 14 },
  heroButtonText: { color: "#FFFFFF", fontSize: 11, fontWeight: "800" },
  heroArt: { width: 95, height: 125, borderRadius: 48, backgroundColor: "#C5E4DF", alignItems: "center", justifyContent: "center", alignSelf: "center", marginLeft: 4, transform: [{ rotate: "12deg" }] },
  quickGrid: { flexDirection: "row", gap: 9, marginBottom: 25 },
  quickCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 17, padding: 12, minHeight: 105 },
  quickIcon: { color: colors.primary, fontSize: 23, marginBottom: 9 },
  quickTitle: { color: colors.ink, fontSize: 11, fontWeight: "800" },
  quickSub: { color: colors.muted, fontSize: 9, marginTop: 3 },
  doctorCard: { backgroundColor: "#FFFFFF", borderRadius: 19, padding: 13, flexDirection: "row", alignItems: "center", marginBottom: 10 },
  doctorName: { color: colors.ink, fontSize: 13, fontWeight: "800", marginBottom: 4 },
  ratingLine: { flexDirection: "row", alignItems: "center", marginTop: 5 },
  star: { color: "#E8AC4B", fontSize: 13, marginRight: 4 },
  rating: { color: colors.ink, fontSize: 11, fontWeight: "800" },
  chevron: { color: "#A5B2B8", fontSize: 25, marginLeft: 8 },
  infoBanner: { backgroundColor: "#FFF0EC", borderRadius: 18, padding: 15, flexDirection: "row", alignItems: "center", marginTop: 12 },
  infoIcon: { color: colors.coral, fontSize: 27, marginRight: 12 },
  infoTitle: { color: colors.ink, fontSize: 12, fontWeight: "800", marginBottom: 4 },
  infoText: { color: colors.muted, fontSize: 10, lineHeight: 15 },
  tabBar: { height: 70, backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: colors.line, flexDirection: "row", justifyContent: "space-around", alignItems: "center", paddingBottom: 5 },
  tabItem: { flex: 1, alignItems: "center", justifyContent: "center", gap: 3 },
  tabIcon: { color: "#9AA8AE", fontSize: 22 },
  tabIconActive: { color: colors.primary },
  tabLabel: { color: "#9AA8AE", fontSize: 9, fontWeight: "600" },
  tabLabelActive: { color: colors.primary, fontWeight: "900" },
  pageLead: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 8, marginBottom: 16 },
  searchBox: { backgroundColor: "#FFFFFF", borderRadius: 15, height: 50, flexDirection: "row", alignItems: "center", paddingHorizontal: 14, marginBottom: 13 },
  searchIcon: { fontSize: 23, color: colors.muted, marginRight: 8 },
  searchInput: { flex: 1, color: colors.ink, fontSize: 12 },
  chip: { backgroundColor: "#FFFFFF", borderRadius: 20, paddingHorizontal: 13, paddingVertical: 9, marginRight: 7 },
  chipActive: { backgroundColor: colors.primary },
  chipText: { color: colors.muted, fontSize: 10, fontWeight: "700" },
  chipTextActive: { color: "#FFFFFF" },
  empty: { textAlign: "center", color: colors.muted, marginTop: 30 },
  emptyCard: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 24, alignItems: "center", marginTop: 15 },
  emptyIcon: { color: colors.primary, fontSize: 38, marginBottom: 10 },
  cardTitle: { color: colors.ink, fontSize: 15, fontWeight: "900", marginBottom: 8 },
  appointmentCard: { backgroundColor: "#FFFFFF", borderRadius: 19, padding: 16, marginBottom: 12 },
  appointmentTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 11 },
  status: { color: colors.green, backgroundColor: colors.greenSoft, paddingHorizontal: 9, paddingVertical: 5, borderRadius: 9, fontSize: 9, fontWeight: "800", overflow: "hidden" },
  statusCancelled: { color: colors.danger, backgroundColor: colors.dangerSoft },
  appointmentMeta: { flexDirection: "row", gap: 18, marginTop: 15, marginBottom: 13 },
  metaText: { color: colors.muted, fontSize: 11, fontWeight: "600" },
  appointmentBottom: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 12 },
  price: { color: colors.primaryDark, fontSize: 18, fontWeight: "900" },
  cancelText: { color: colors.danger, fontSize: 11, fontWeight: "800" },
  profileHero: { backgroundColor: "#FFFFFF", borderRadius: 22, alignItems: "center", padding: 23, marginTop: 10, marginBottom: 16 },
  profileName: { color: colors.ink, fontSize: 19, fontWeight: "900", marginTop: 12, marginBottom: 4 },
  editLink: { color: colors.primary, fontSize: 12, fontWeight: "800", marginTop: 10 },
  menuCard: { backgroundColor: "#FFFFFF", borderRadius: 20, paddingHorizontal: 15 },
  menuRow: { flexDirection: "row", alignItems: "center", paddingVertical: 16 },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },
  menuIcon: { width: 39, height: 39, borderRadius: 13, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center", marginRight: 12 },
  menuTitle: { color: colors.ink, fontSize: 13, fontWeight: "800", marginBottom: 3 },
  header: { flexDirection: "row", alignItems: "center", minHeight: 52, marginBottom: 15 },
  back: { width: 34, height: 34, borderRadius: 12, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", marginRight: 9 },
  backText: { color: colors.ink, fontSize: 27, lineHeight: 30 },
  headerTitle: { flex: 1, color: colors.ink, fontSize: 19, fontWeight: "900" },
  headerRight: { color: colors.primary, fontSize: 12, fontWeight: "800" },
  detailPage: { paddingHorizontal: 20, paddingBottom: 28, flexGrow: 1 },
  detailHero: { alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 22, padding: 22, marginBottom: 15 },
  detailName: { color: colors.ink, fontSize: 18, fontWeight: "900", textAlign: "center", marginTop: 12, marginBottom: 5 },
  detailStats: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 7, marginTop: 12 },
  statPill: { color: colors.primaryDark, backgroundColor: colors.primarySoft, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 12, fontSize: 10, fontWeight: "800", overflow: "hidden" },
  contentCard: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 17, marginBottom: 14 },
  bodyText: { color: colors.muted, fontSize: 12, lineHeight: 20 },
  divider: { height: 1, backgroundColor: colors.line, marginVertical: 14 },
  bottomAction: { position: "absolute", bottom: 0, left: 0, right: 0, paddingVertical: 12, backgroundColor: colors.background },
  selectedDoctor: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 18, padding: 13, marginBottom: 23 },
  priceSmall: { color: colors.primaryDark, fontSize: 12, fontWeight: "900" },
  optionRow: { minHeight: 49, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#FFFFFF", borderRadius: 13, paddingHorizontal: 14, marginBottom: 8, borderWidth: 1, borderColor: "transparent" },
  optionSelected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  optionText: { color: colors.ink, fontSize: 12, fontWeight: "700" },
  radio: { color: colors.primary, fontSize: 17 },
  timeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 9, marginBottom: 20 },
  timeChip: { width: "30%", paddingVertical: 12, borderRadius: 13, backgroundColor: "#FFFFFF", alignItems: "center", borderWidth: 1, borderColor: colors.line },
  timeChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  timeText: { color: colors.ink, fontSize: 12, fontWeight: "800" },
  timeTextActive: { color: "#FFFFFF" },
  summary: { backgroundColor: "#FFFFFF", borderRadius: 19, padding: 16, marginBottom: 20 },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 8 },
  summaryValue: { color: colors.ink, fontSize: 11, fontWeight: "800", maxWidth: "60%", textAlign: "right" },
  paymentIntro: { alignItems: "center", marginTop: 10, marginBottom: 20 },
  paymentIcon: { width: 62, height: 62, borderRadius: 22, backgroundColor: colors.greenSoft, alignItems: "center", justifyContent: "center" },
  tinyNote: { color: colors.muted, fontSize: 10, lineHeight: 15, marginTop: 13 },
  switchRow: { minHeight: 64, flexDirection: "row", alignItems: "center", borderBottomWidth: 1, borderBottomColor: colors.line, paddingVertical: 9 },
  inputLabel: { color: colors.ink, fontSize: 12, fontWeight: "800", marginTop: 12, marginBottom: 7 },
  input: { backgroundColor: colors.background, borderRadius: 13, paddingHorizontal: 13, height: 48, color: colors.ink, fontSize: 13 },
});

