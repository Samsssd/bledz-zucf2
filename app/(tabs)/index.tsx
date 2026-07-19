import React, { useState } from 'react';
import { View, Pressable, StyleSheet, Dimensions, useWindowDimensions } from 'react-native';
import { Text } from '@/components/Text';
import { ExpressScreen } from '@/components/ExpressScreen';
import Colors from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Svg, Defs, LinearGradient as SvgLinear, Rect, Path, Circle, Stop } from 'react-native-svg';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const C = Colors.light;

const ERAS = [
  { tag: 'Préhistoire', title: 'Premiers vestiges', hint: 'Tassili, fresques rupestres' },
  { tag: 'Numidie', title: 'Royaumes numides', hint: 'Massinisse, Cirta' },
  { tag: 'Antiquité', title: 'Afrique romaine', hint: 'Timgad, Tipasa, Djémila' },
  { tag: 'Moyen Âge', title: 'Dynasties berbères', hint: 'Almoravides, Almohades' },
  { tag: 'Époque ottomane', title: 'Régence d\'Alger', hint: 'Alger, régence et commerce' },
  { tag: 'Période coloniale', title: '1830–1962', hint: 'Conquête, résistances' },
  { tag: 'Indépendance', title: 'Algérie indépendante', hint: '1962 et au-delà' },
];

const SHEETS = [
  { title: 'La Numidie', sub: 'Fiche thématique', body: 'Royaumes, cités et routes de l\'intérieur.' },
  { title: 'Carrefour méditerranéen', sub: 'Fiche thématique', body: 'Ports, échanges et influences croisées.' },
  { title: 'Villes et architecture', sub: 'Fiche thématique', body: 'Medersas, ksour, architectures de terre.' },
  { title: 'Résistances', sub: 'Fiche thématique', body: 'Figures et mouvements au fil des siècles.' },
];

const READS = [
  { kicker: 'Article', title: 'Comprendre la frise chronologique', meta: 'Lecture · 6 min' },
  { kicker: 'Article', title: 'Lire les grandes périodes de l\'histoire', meta: 'Lecture · 9 min' },
  { kicker: 'Article', title: 'Du royaume numide à la régence', meta: 'Lecture · 7 min' },
];

function Mosaic({ opacity = 0.18 }: { opacity?: number }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="none">
      <Defs>
        <SvgLinear id="m" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={C.accent} stopOpacity="0.9" />
          <Stop offset="1" stopColor={C.tint} stopOpacity="0.2" />
        </SvgLinear>
      </Defs>
      {Array.from({ length: 7 }).map((_, r) =>
        Array.from({ length: 11 }).map((__, c) => {
          const x = c * 30 + (r % 2 === 0 ? 0 : 15);
          const y = r * 28;
          const flip = (r + c) % 2 === 0;
          return (
            <Path
              key={`${r}-${c}`}
              d={flip ? `M${x} ${y} L${x + 26} ${y} L${x + 13} ${y + 22} Z` : `M${x + 13} ${y} L${x + 26} ${y + 22} L${x} ${y + 22} Z`}
              fill="url(#m)"
              opacity={opacity * (0.4 + ((r * 3 + c) % 6) / 10)}
            />
          );
        })
      )}
      <Circle cx="280" cy="34" r="48" fill={C.accent} opacity={opacity * 0.4} />
    </Svg>
  );
}

export default function HomeScreen() {
  const [intro, setIntro] = useState(false);
  const [activeEra, setActiveEra] = useState(0);
  const [openSheet, setOpenSheet] = useState<number | null>(null);
  const [saved, setSaved] = useState<boolean[]>(READS.map(() => false));
  const { width } = useWindowDimensions();
  const cardW = Math.min(width * 0.72, 280);

  const toggleSaved = (i: number) =>
    setSaved((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  return (
    <ExpressScreen contentContainerStyle={{ paddingHorizontal: 0 }}>
      {/* HERO */}
      <LinearGradient
        colors={['#2A1C12', '#16120E']}
        locations={[0, 0.85]}
        style={styles.hero}
      >
        <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
          <Mosaic opacity={0.16} />
        </View>
        <View style={styles.heroInner}>
          <View style={styles.eyebrowRow}>
            <View style={styles.eyebrowDot} />
            <Text className="text-xs font-sans-semibold uppercase tracking-widest" style={{ color: C.accent, letterSpacing: 3 }}>
              Histoire · Algérie
            </Text>
          </View>

          <Text
            className="text-6xl font-sans-black"
            style={{ color: C.text, lineHeight: 52, marginTop: 18 }}
          >
            {"Mémoires\nd'une\nnation."}
          </Text>

          <Text className="text-sm font-sans" style={{ color: C.muted, marginTop: 16, maxWidth: 300, lineHeight: 22 }}>
            Articles, frise chronologique et fiches thématiques pour parcourir les grandes périodes classiques de l'histoire de l'Algérie.
          </Text>

          <View style={{ flexDirection: 'row', gap: 12, marginTop: 24 }}>
            <Pressable
              onPress={() => setIntro((v) => !v)}
              style={({ pressed }) => [
                styles.primaryBtn,
                { backgroundColor: C.tint, opacity: pressed ? 0.88 : 1 },
              ]}
            >
              <Text className="text-sm font-sans-bold" style={{ color: '#FFFFFF' }}>
                {intro ? 'Continuer la visite' : 'Commencer la visite'}
              </Text>
              <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
            </Pressable>

            <View style={[styles.ghostBtn, { borderColor: C.border }]}>
              <Text className="text-sm font-sans-semibold" style={{ color: C.text }}>
                Sommaire
              </Text>
            </View>
          </View>

          {intro && (
            <View style={[styles.introCard, { backgroundColor: C.surface, borderColor: C.border }]}>
              <Text className="text-xs font-sans-semibold uppercase" style={{ color: C.accent, letterSpacing: 2 }}>
                Pour commencer
              </Text>
              <Text className="text-sm font-sans" style={{ color: C.muted, marginTop: 8, lineHeight: 20 }}>
                Suivez la frise pour traverser les siècles, puis ouvrez les fiches pour approfondir chaque période.
              </Text>
            </View>
          )}
        </View>
      </LinearGradient>

      {/* FRISE CHRONOLOGIQUE */}
      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <View>
            <Text className="text-xs font-sans-semibold uppercase" style={{ color: C.accent, letterSpacing: 2 }}>
              01 · Frise
            </Text>
            <Text className="text-2xl font-sans-bold" style={{ color: C.text, marginTop: 6 }}>
              Traverser les siècles
            </Text>
          </View>
          <View style={[styles.chip, { borderColor: C.border }]}>
            <Text className="text-xs font-sans-semibold" style={{ color: C.muted }}>
              {activeEra + 1}/{ERAS.length}
            </Text>
          </View>
        </View>

        <View style={styles.scrollWrap}>
          <View
            style={styles.horizontalScroll}
            onStartShouldSetResponder={() => true}
            onResponderMove={(e) => {
              const idx = Math.round(e.nativeEvent.locationX / cardW);
              setActiveEra(Math.min(ERAS.length - 1, Math.max(0, idx)));
            }}
          >
            {ERAS.map((era, i) => {
              const active = i === activeEra;
              return (
                <View
                  key={era.tag}
                  style={[
                    styles.eraCard,
                    { width: cardW, backgroundColor: active ? C.tint : C.surface, borderColor: active ? C.tint : C.border },
                  ]}
                >
                  <View style={[styles.eraIndex, { backgroundColor: active ? 'rgba(255,255,255,0.2)' : C.border }]}>
                    <Text className="text-xs font-sans-bold" style={{ color: active ? '#FFFFFF' : C.accent }}>
                      {String(i + 1).padStart(2, '0')}
                    </Text>
                  </View>
                  <Text className="text-base font-sans-bold" style={{ color: active ? '#FFFFFF' : C.text, marginTop: 14 }}>
                    {era.title}
                  </Text>
                  <Text className="text-xs font-sans-semibold uppercase" style={{ color: active ? 'rgba(255,255,255,0.7)' : C.muted, marginTop: 4, letterSpacing: 1 }}>
                    {era.tag}
                  </Text>
                  <Text className="text-sm font-sans" style={{ color: active ? 'rgba(255,255,255,0.85)' : C.muted, marginTop: 12, lineHeight: 20 }}>
                    {era.hint}
                  </Text>
                </View>
              );
            })}
            <View style={{ width: 4 }} />
          </View>
        </View>

        <View style={styles.rail}>
          {ERAS.map((_, i) => (
            <Pressable
              key={i}
              onPress={() => setActiveEra(i)}
              style={[styles.railSeg, { backgroundColor: i === activeEra ? C.accent : C.border }]}
            />
          ))}
        </View>
      </View>

      {/* FICHES THÉMATIQUES */}
      <View style={[styles.section, { backgroundColor: '#1B140F' }]}>
        <View style={styles.sectionHead}>
          <View>
            <Text className="text-xs font-sans-semibold uppercase" style={{ color: C.accent, letterSpacing: 2 }}>
              02 · Fiches
            </Text>
            <Text className="text-2xl font-sans-bold" style={{ color: C.text, marginTop: 6 }}>
              Thématiques à explorer
            </Text>
          </View>
        </View>

        <View style={styles.sheetGrid}>
          {SHEETS.map((s, i) => {
            const open = openSheet === i;
            return (
              <Pressable
                key={s.title}
                onPress={() => setOpenSheet(open ? null : i)}
                style={({ pressed }) => [
                  styles.sheet,
                  {
                    backgroundColor: C.surface,
                    borderColor: open ? C.accent : C.border,
                    opacity: pressed ? 0.92 : 1,
                  },
                ]}
              >
                <View style={styles.sheetTop}>
                  <View style={[styles.sheetDot, { backgroundColor: i % 2 ? C.tint : C.accent }]} />
                  <Text className="text-xs font-sans-semibold uppercase" style={{ color: C.muted, letterSpacing: 1 }}>
                    {s.sub}
                  </Text>
                </View>
                <Text className="text-lg font-sans-bold" style={{ color: C.text, marginTop: 10 }}>
                  {s.title}
                </Text>
                <Text
                  className="text-sm font-sans"
                  style={{ color: C.muted, marginTop: 8, lineHeight: 20 }}
                  numberOfLines={open ? undefined : 2}
                >
                  {s.body}
                </Text>
                <View style={styles.sheetFooter}>
                  <Text className="text-xs font-sans-semibold" style={{ color: open ? C.accent : C.muted }}>
                    {open ? 'Refermer' : 'Ouvrir la fiche'}
                  </Text>
                  <MaterialCommunityIcons
                    name={open ? 'chevron-up' : 'chevron-right'}
                    size={16}
                    color={open ? C.accent : C.muted}
                  />
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* À LIRE */}
      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <View>
            <Text className="text-xs font-sans-semibold uppercase" style={{ color: C.accent, letterSpacing: 2 }}>
              03 · Articles
            </Text>
            <Text className="text-2xl font-sans-bold" style={{ color: C.text, marginTop: 6 }}>
              À lire
            </Text>
          </View>
        </View>

        <View style={{ gap: 12 }}>
          {READS.map((r, i) => (
            <Pressable
              key={r.title}
              onPress={() => toggleSaved(i)}
              style={({ pressed }) => [
                styles.readCard,
                { backgroundColor: C.surface, borderColor: C.border, opacity: pressed ? 0.92 : 1 },
              ]}
            >
              <View style={{ flex: 1, gap: 6 }}>
                <Text className="text-xs font-sans-semibold uppercase" style={{ color: C.accent, letterSpacing: 1 }}>
                  {r.kicker}
                </Text>
                <Text className="text-base font-sans-semibold" style={{ color: C.text, lineHeight: 22 }}>
                  {r.title}
                </Text>
                <Text className="text-xs font-sans" style={{ color: C.muted }}>
                  {r.meta}
                </Text>
              </View>
              <View style={styles.saveBtn}>
                <MaterialCommunityIcons
                  name={saved[i] ? 'bookmark' : 'bookmark-outline'}
                  size={20}
                  color={saved[i] ? C.accent : C.muted}
                />
              </View>
            </Pressable>
          ))}
        </View>

        <View style={[styles.footNote, { borderColor: C.border }]}>
          <MaterialCommunityIcons name="book-open-variant" size={18} color={C.accent} />
          <Text className="text-xs font-sans" style={{ color: C.muted, lineHeight: 18 }}>
            Une sélection pour préparer votre traversée des grandes périodes de l'histoire de l'Algérie.
          </Text>
        </View>
      </View>
    </ExpressScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 36,
    overflow: 'hidden',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  heroInner: { position: 'relative', zIndex: 2 },
  eyebrowRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  eyebrowDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.accent },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 16,
  },
  ghostBtn: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  introCard: {
    marginTop: 22,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 36,
    paddingBottom: 8,
  },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  scrollWrap: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  horizontalScroll: {
    flexDirection: 'row',
    gap: 14,
    overflow: 'hidden',
    paddingVertical: 4,
  },
  eraCard: {
    padding: 18,
    borderRadius: 22,
    borderWidth: 1,
  },
  eraIndex: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rail: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 18,
  },
  railSeg: {
    flex: 1,
    height: 3,
    borderRadius: 2,
  },
  sheetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  sheet: {
    flex: 1,
    minWidth: 150,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
  },
  sheetTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sheetDot: { width: 8, height: 8, borderRadius: 4 },
  sheetFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  readCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
  },
  saveBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 22,
    paddingTop: 18,
    borderTopWidth: 1,
  },
});
