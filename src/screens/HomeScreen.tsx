import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "../theme/theme";

export function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={styles.logoBadge}>
              <Ionicons name="nutrition" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Offline & Seguro</Text>
            </View>
          </View>
          <Text style={styles.heroTitle}>SuinoTech Pro</Text>
          <Text style={styles.heroSubtitle}>
            Gestao Nutricional de Precisao e Diario Clinico do Plantel
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Modulos da Granja</Text>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate("Calculadora")}
        >
          <View style={[styles.iconBox, { backgroundColor: "#DCFCE7" }]}>
            <Ionicons name="calculator" size={26} color="#15803D" />
          </View>
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>Calculadora por Piara</Text>
            <Text style={styles.cardDesc}>
              Racao pronta, mistura na granja e comedouros (Base Embrapa).
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color={COLORS.textMuted} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate("Saude & Audio")}
        >
          <View style={[styles.iconBox, { backgroundColor: "#DBEAFE" }]}>
            <Ionicons name="mic" size={26} color="#1D4ED8" />
          </View>
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>Diario Clinico & Voz</Text>
            <Text style={styles.cardDesc}>
              Grave notas na baia, anexe audios e controle alertas veterinarios.
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color={COLORS.textMuted} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate("Guia Vet")}
        >
          <View style={[styles.iconBox, { backgroundColor: "#FEF3C7" }]}>
            <Ionicons name="medkit" size={26} color="#B45309" />
          </View>
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>Guia Vet & Suplementos</Text>
            <Text style={styles.cardDesc}>
              Consulte sintomas, protocolos de tratamento e quando chamar o vet.
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color={COLORS.textMuted} />
        </TouchableOpacity>

        <View style={styles.securityFooter}>
          <Ionicons name="shield-checkmark" size={18} color={COLORS.primary} />
          <Text style={styles.securityText}>
            Banco SQLite Local Criptografado + Sandbox de Audio Ativo
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: { padding: 18, paddingBottom: 40 },
  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 22,
    marginBottom: 22,
    elevation: 4,
  },
  heroTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  logoBadge: { backgroundColor: "#FFF", padding: 10, borderRadius: 14 },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#4ADE80", marginRight: 6 },
  statusText: { color: "#FFF", fontSize: 12, fontWeight: "600" },
  heroTitle: { fontSize: 26, fontWeight: "800", color: "#FFF" },
  heroSubtitle: { fontSize: 14, color: "#BBF7D0", marginTop: 4, lineHeight: 20 },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: COLORS.textPrimary, marginBottom: 12 },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
  },
  iconBox: { padding: 12, borderRadius: 14, marginRight: 14 },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: "700", color: COLORS.textPrimary },
  cardDesc: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2, lineHeight: 17 },
  securityFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
    gap: 6,
  },
  securityText: { fontSize: 12, color: COLORS.textSecondary, fontWeight: "500" },
});
