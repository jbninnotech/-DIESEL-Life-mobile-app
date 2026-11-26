import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { THEME } from "@/constants/theme";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

interface Service {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  color: string;
  bg: string;
}

const SERVICES: Service[] = [
  {
    id: "diesel",
    title: "Doorstep Diesel Delivery",
    description: "Fuel delivered to your site, vehicle or generator.",
    icon: "gas-station",
    color: "#0891B2",
    bg: "#E0F2FE",
  },
  {
    id: "bulk",
    title: "Bulk Fuel Supply",
    description: "Large quantity orders for industries and fleets.",
    icon: "truck-fast",
    color: "#7C3AED",
    bg: "#EDE9FE",
  },
  {
    id: "scheduled",
    title: "Scheduled Delivery",
    description: "Book a delivery slot in advance.",
    icon: "calendar-clock",
    color: "#EA580C",
    bg: "#FFEDD5",
  },
  {
    id: "emergency",
    title: "Emergency Fuel",
    description: "Urgent refuelling when you run out.",
    icon: "alert-circle",
    color: "#DC2626",
    bg: "#FEE2E2",
  },
  {
    id: "generator",
    title: "Generator Refuelling",
    description: "Regular top-ups for DG sets and backup power.",
    icon: "flash",
    color: "#16A34A",
    bg: "#DCFCE7",
  },
  {
    id: "fleet",
    title: "Fleet Refuelling",
    description: "On-site fuelling for your vehicle fleet.",
    icon: "bus",
    color: "#0284C7",
    bg: "#E0F2FE",
  },
];

export default function ServicesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      // No previous screen: go to the Home tab. Change the path if your route differs.
      router.replace("/(tabs)/(home)");
    }
  };

  const handlePress = (service: Service) => {
  router.navigate({
    pathname: "/(tabs)/(book)",
    params: { from: "services", service: service.id },
  });
};

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <LinearGradient
        colors={["#0891B2", "#0284C7"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.headerGradient, { paddingTop: Math.max(insets.top, 16) }]}
      >
        <View style={styles.headerTop}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={handleBack}
            activeOpacity={0.8}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <MaterialCommunityIcons name="arrow-left" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.headerTitleWrap}>
            <Text style={styles.headerTitle}>Our Services</Text>
            <Text style={styles.headerSubtitle}>
              Choose what you need and we will deliver
            </Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {SERVICES.map((service) => (
          <TouchableOpacity
            key={service.id}
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => handlePress(service)}
          >
            <View style={[styles.iconWrap, { backgroundColor: service.bg }]}>
              <MaterialCommunityIcons
                name={service.icon}
                size={26}
                color={service.color}
              />
            </View>

            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{service.title}</Text>
              <Text style={styles.cardDesc}>{service.description}</Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={22}
              color="#94A3B8"
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  headerGradient: {
    paddingHorizontal: 16,
    paddingBottom: 18,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitleWrap: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#E0F2FE",
    marginTop: 4,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    gap: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    elevation: 2,
    shadowColor: "#0F172A",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: THEME.colors.textPrimary,
  },
  cardDesc: {
    fontSize: 12,
    fontWeight: "500",
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
});