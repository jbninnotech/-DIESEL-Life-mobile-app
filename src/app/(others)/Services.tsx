import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { THEME } from "../../constants/theme";
import {
  CATEGORY_ROUTES,
  PRODUCT_CATEGORIES,
  SERVICES_BANNER,
} from "../../data/Servicecategories";

const WHY_ITEMS = [
  { icon: "clock-check-outline", label: "On-Time\nDelivery" },
  { icon: "water-check-outline", label: "Quality\nFuel" },
  { icon: "tag-check-outline", label: "Transparent\nPricing" },
];

export default function ServicesScreen() {
  const insets = useSafeAreaInsets();

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)/(home)" as any);
  };

  return (
    <View style={styles.root}>
      {/* White icons and time on the gradient */}
      <StatusBar style="light" />

      {/* Gradient header (same colours as ProfileHeader) */}
      <LinearGradient
        colors={[THEME.colors.gradientStart, THEME.colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.headerGradient, { paddingTop: insets.top + 8 }]}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleBack}
            style={styles.headerBtn}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={22}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle} numberOfLines={1}>
            Services
          </Text>

          <TouchableOpacity
            style={styles.headerBtn}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Search"
          >
            <MaterialCommunityIcons name="magnify" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: Math.max(insets.bottom, 16) + 24,
        }}
      >
        {/* Banner */}
        <View style={styles.banner}>
          <Image
            source={{ uri: SERVICES_BANNER }}
            style={styles.bannerImage}
            resizeMode="cover"
          />
        </View>

        {/* Our Services */}
        <Text style={styles.sectionTitle}>Our Services</Text>

        <View style={styles.list}>
          {PRODUCT_CATEGORIES.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.row}
              activeOpacity={0.8}
              onPress={() => router.push(CATEGORY_ROUTES[item.id] as any)}
            >
              <Image source={{ uri: item.image }} style={styles.rowImage} />
              <View style={{ flex: 1 }}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowSub}>{item.subtitle}</Text>
              </View>
              <MaterialCommunityIcons
                name="chevron-right"
                size={22}
                color={THEME.colors.textMuted}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Why Choose Us */}
        <Text style={styles.sectionTitle}>Why Choose Us?</Text>
        <View style={styles.whyRow}>
          {WHY_ITEMS.map((w) => (
            <View key={w.label} style={styles.whyItem}>
              <MaterialCommunityIcons
                name={w.icon as any}
                size={28}
                color={THEME.colors.primary}
              />
              <Text style={styles.whyLabel}>{w.label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: THEME.colors.background },
  headerGradient: {
    paddingHorizontal: 12,
    paddingBottom: 16,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  header: {
    height: 44,
    flexDirection: "row",
    alignItems: "center",
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    flex: 1,
    marginLeft: 12,
    fontSize: 18,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  banner: {
    height: 170,
    borderRadius: THEME.radius.lg,
    overflow: "hidden",
    backgroundColor: "#0F172A",
    marginBottom: 18,
  },
  bannerImage: { width: "100%", height: "100%" },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: THEME.colors.textPrimary,
    marginBottom: 12,
  },
  list: { gap: 10, marginBottom: 20 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: THEME.colors.surface,
    padding: 12,
    borderRadius: THEME.radius.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  rowImage: { width: 64, height: 64, borderRadius: 12 },
  rowTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: THEME.colors.textPrimary,
  },
  rowSub: { fontSize: 12, color: THEME.colors.textSecondary, marginTop: 2 },
  whyRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radius.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    paddingVertical: 16,
  },
  whyItem: { alignItems: "center", gap: 6 },
  whyLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: THEME.colors.textPrimary,
    textAlign: "center",
    lineHeight: 15,
  },
});
