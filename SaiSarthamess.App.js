import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView, Alert, Linking, TextInput, Platform } from 'react-native';

export default function App() {
  const NOTIFICATION_PHONE = '919766228384';

  const [currentTab, setCurrentTab] = useState('customer');
  const [mealType, setMealType] = useState('full'); // 'full' (130) or 'chapatiBhaji' (80)
  const [shift, setShift] = useState('Lunch');
  const [isPaused, setIsPaused] = useState(false);
  const [extraChapatis, setExtraChapatis] = useState(0);

  // Customer Contact & Short Address States
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [societyName, setSocietyName] = useState('');
  const [flatNumber, setFlatNumber] = useState('');

  // Event Order Form States
  const [selectedEventType, setSelectedEventType] = useState('Birthday Party');
  const [guestCount, setGuestCount] = useState('');
  const [eventDate, setEventDate] = useState('');

  // Calculate Total Bill
  const baseMealPrice = isPaused ? 0 : (mealType === 'full' ? 130 : 80);
  const extraChapatiPrice = extraChapatis * 13;
  const totalBill = baseMealPrice + extraChapatiPrice;

  // Dispatch via WhatsApp
  const sendWhatsApp = (msg) => {
    const url = "https://wa.me/" + NOTIFICATION_PHONE + "?text=" + encodeURIComponent(msg);
    Linking.openURL(url).catch(() => {
      Alert.alert("Error", "Could not open WhatsApp. Please ensure it is installed.");
    });
  };

  // Dispatch via Text SMS
  const sendSMS = (msg) => {
    const separator = Platform.OS === 'ios' ? '&' : '?';
    const url = "sms:" + NOTIFICATION_PHONE + separator + "body=" + encodeURIComponent(msg);
    Linking.openURL(url).catch(() => {
      Alert.alert("Error", "Could not open default SMS messaging app.");
    });
  };

  // Handle Daily Tiffin Confirmation
  const handleDailyOrderSubmit = () => {
    if (!customerName || !customerPhone || !societyName || !flatNumber) {
      Alert.alert("Missing Details", "Please fill in your Name, Mobile Number, Society Name, and Flat Number.");
      return;
    }

    const mealName = isPaused ? "PAUSED (No Meal)" : (mealType === 'full' ? "Full Tiffin Box (₹130)" : "Chapati & Bhaji (₹80)");

    const message = "🚨 NEW TIFFIN ORDER CONFIRMED 🚨\n\n" +
      "👤 CUSTOMER DETAILS:\n" +
      "• Name: " + customerName + "\n" +
      "• Phone: " + customerPhone + "\n" +
      "• Address: Flat " + flatNumber + ", " + societyName + "\n\n" +
      "🍱 ORDER SUMMARY:\n" +
      "• Shift: " + shift + "\n" +
      "• Meal Selected: " + mealName + "\n" +
      "• Extra Chapatis: " + extraChapatis + " (₹" + extraChapatiPrice + ")\n\n" +
      "💰 TOTAL BILL: ₹" + totalBill;

    Alert.alert(
      "Confirm Order (Total: ₹" + totalBill + ")",
      "Choose how you want to send your notification to +91 " + NOTIFICATION_PHONE + ":",
      [
        { text: "WhatsApp", onPress: () => sendWhatsApp(message) },
        { text: "Text SMS", onPress: () => sendSMS(message) },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  // Handle Event Catering Confirmation
  const handleEventOrderSubmit = () => {
    if (!customerName || !customerPhone || !societyName || !flatNumber || !guestCount || !eventDate) {
      Alert.alert("Missing Details", "Please fill in all customer address details, guest count, and date.");
      return;
    }

    const message = "🎉 NEW EVENT CATERING ORDER 🎉\n\n" +
      "👤 CUSTOMER DETAILS:\n" +
      "• Name: " + customerName + "\n" +
      "• Phone: " + customerPhone + "\n" +
      "• Location: Flat " + flatNumber + ", " + societyName + "\n\n" +
      "🎈 EVENT DETAILS:\n" +
      "• Event Type: " + selectedEventType + "\n" +
      "• Guests: " + guestCount + " People\n" +
      "• Date: " + eventDate;

    Alert.alert(
      "Send Event Booking",
      "Choose notification method:",
      [
        { text: "WhatsApp", onPress: () => sendWhatsApp(message) },
        { text: "Text SMS", onPress: () => sendSMS(message) },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.brandTitle}>SHRI SAI SAMARTH</Text>
        <Text style={styles.brandSubtitle}>100% Pure Veg • Home Style Meal Box</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tabButton, currentTab === 'customer' && styles.activeTab]}
          onPress={() => setCurrentTab('customer')}>
          <Text style={[styles.tabText, currentTab === 'customer' && styles.activeTabText]}>Daily Tiffin</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tabButton, currentTab === 'events' && styles.activeTab]}
          onPress={() => setCurrentTab('events')}>
          <Text style={[styles.tabText, currentTab === 'events' && styles.activeTabText]}>Event Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tabButton, currentTab === 'kitchen' && styles.activeTab]}
          onPress={() => setCurrentTab('kitchen')}>
          <Text style={[styles.tabText, currentTab === 'kitchen' && styles.activeTabText]}>Kitchen Hub</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* CUSTOMER CONTACT & ADDRESS FORM */}
        <View style={styles.card}>
          <Text style={styles.cardHeader}>Customer & Address Details</Text>

          <View style={styles.inputRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>Your Name *</Text>
              <TextInput 
                style={styles.input} 
                placeholder="e.g. Rahul Sharma" 
                value={customerName}
                onChangeText={setCustomerName}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>Mobile Phone *</Text>
              <TextInput 
                style={styles.input} 
                placeholder="10-digit number" 
                keyboardType="phone-pad"
                value={customerPhone}
                onChangeText={setCustomerPhone}
              />
            </View>
          </View>

          <View style={styles.inputRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>Society Name *</Text>
              <TextInput 
                style={styles.input} 
                placeholder="e.g. Tanish Orchid Ph 2" 
                value={societyName}
                onChangeText={setSocietyName}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>Flat / Wing No. *</Text>
              <TextInput 
                style={styles.input} 
                placeholder="e.g. B-805" 
                value={flatNumber}
                onChangeText={setFlatNumber}
              />
            </View>
          </View>
        </View>

        {currentTab === 'customer' ? (
          /* DAILY TIFFIN TAB */
          <View>
            <Text style={styles.sectionTitle}>1. Select Meal Shift</Text>
            <View style={styles.shiftRow}>
              {['Lunch', 'Dinner'].map((s) => (
                <TouchableOpacity 
                  key={s} 
                  style={[styles.shiftCard, shift === s && styles.activeShiftCard]}
                  onPress={() => setShift(s)}>
                  <Text style={[styles.shiftText, shift === s && styles.activeShiftText]}>
                    {s} ({s === 'Lunch' ? 'Cut-off 9 AM' : 'Cut-off 5 PM'})
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>2. Choose Meal Plan</Text>
            <TouchableOpacity 
              style={[styles.planCard, mealType === 'full' && styles.selectedPlan]}
              onPress={() => setMealType('full')}>
              <Text style={styles.planTitle}>Full Tiffin Box — ₹130</Text>
              <Text style={styles.planSub}>Complete meal with Chapati, Sabzi, Rice, Dal & Salad</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.planCard, mealType === 'chapatiBhaji' && styles.selectedPlan]}
              onPress={() => setMealType('chapatiBhaji')}>
              <Text style={styles.planTitle}>Chapati & Bhaji Only — ₹80</Text>
              <Text style={styles.planSub}>Light meal with fresh Chapatis and daily Special Sabzi</Text>
            </TouchableOpacity>

            {/* Pause/Resume Status */}
            <View style={[styles.card, isPaused ? styles.pausedCard : styles.activeCard]}>
              <Text style={styles.cardHeader}>Today's Status</Text>
              <Text style={styles.statusText}>
                {isPaused ? 'PAUSED (No food will be cooked)' : `ACTIVE (${mealType === 'full' ? 'Full Box ₹130' : 'Chapati Bhaji ₹80'})`}
              </Text>
              <TouchableOpacity 
                style={[styles.actionBtn, isPaused ? styles.resumeBtn : styles.pauseBtn]}
                onPress={() => setIsPaused(!isPaused)}>
                <Text style={styles.btnText}>{isPaused ? 'Resume Tiffin' : 'Pause Tiffin'}</Text>
              </TouchableOpacity>
            </View>

            {/* Add-Ons */}
            <Text style={styles.sectionTitle}>3. Add-Ons</Text>
            <View style={styles.card}>
              <View style={styles.addonRow}>
                <View>
                  <Text style={styles.addonName}>Extra Chapati</Text>
                  <Text style={styles.addonPrice}>₹13 per chapati</Text>
                </View>
                <View style={styles.counterRow}>
                  <TouchableOpacity 
                    style={styles.counterBtn} 
                    onPress={() => setExtraChapatis(Math.max(0, extraChapatis - 1))}>
                    <Text style={styles.counterText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.counterValue}>{extraChapatis}</Text>
                  <TouchableOpacity 
                    style={styles.counterBtn} 
                    onPress={() => setExtraChapatis(extraChapatis + 1)}>
                    <Text style={styles.counterText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Total Bill Summary Box */}
            <View style={styles.billCard}>
              <View style={styles.billRow}>
                <Text style={styles.billLabel}>Base Meal Price:</Text>
                <Text style={styles.billValue}>₹{baseMealPrice}</Text>
              </View>
              <View style={styles.billRow}>
                <Text style={styles.billLabel}>Extra Chapatis ({extraChapatis}):</Text>
                <Text style={styles.billValue}>₹{extraChapatiPrice}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.billRow}>
                <Text style={styles.totalLabel}>TOTAL BILL:</Text>
                <Text style={styles.totalValue}>₹{totalBill}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.saveBtn} onPress={handleDailyOrderSubmit}>
              <Text style={styles.saveBtnText}>Confirm Order & Notify Vendor</Text>
            </TouchableOpacity>
          </View>
        ) : currentTab === 'events' ? (
          /* EVENT CATERING TAB */
          <View>
            <Text style={styles.sectionTitle}>Party & Function Catering</Text>

            <View style={styles.eventGrid}>
              {['Birthday Party', 'Kitty Party', 'Office Events', 'Family Functions', 'Other Functions'].map((event) => (
                <TouchableOpacity 
                  key={event}
                  style={[styles.eventChip, selectedEventType === event && styles.selectedEventChip]}
                  onPress={() => setSelectedEventType(event)}>
                  <Text style={[styles.eventChipText, selectedEventType === event && styles.selectedEventChipText]}>
                    {event}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.card}>
              <Text style={styles.inputLabel}>Estimated Guest Count *</Text>
              <TextInput 
                style={styles.input} 
                placeholder="e.g. 35" 
                keyboardType="numeric"
                value={guestCount}
                onChangeText={setGuestCount}
              />

              <Text style={styles.inputLabel}>Event Date *</Text>
              <TextInput 
                style={styles.input} 
                placeholder="e.g. DD/MM/YYYY" 
                value={eventDate}
                onChangeText={setEventDate}
              />
            </View>

            <TouchableOpacity style={styles.saveBtn} onPress={handleEventOrderSubmit}>
              <Text style={styles.saveBtnText}>Submit Event Booking Alert</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* KITCHEN DASHBOARD TAB */
          <View>
            <Text style={styles.sectionTitle}>Kitchen Prep Counter ({shift})</Text>
            <View style={styles.gridRow}>
              <View style={[styles.gridCard, { backgroundColor: '#E8F5E9' }]}>
                <Text style={styles.gridNumber}>32</Text>
                <Text style={styles.gridLabel}>Full Tiffins (₹130)</Text>
              </View>
              <View style={[styles.gridCard, { backgroundColor: '#E3F2FD' }]}>
                <Text style={styles.gridNumber}>14</Text>
                <Text style={styles.gridLabel}>Chapati Bhaji (₹80)</Text>
              </View>
            </View>

            <View style={[styles.card, { backgroundColor: '#FFF8E1' }]}>
              <Text style={styles.clusterTitle}>Vendor Notification Numbers</Text>
              <Text style={styles.clusterDetail}>Primary Order Alert Number: +91 9766228384</Text>
              <Text style={styles.clusterDetail}>Banner Helpline Numbers: 9420903648 / 8381049575</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#8B0000', padding: 16, alignItems: 'center' },
  brandTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  brandSubtitle: { color: '#FFD700', fontSize: 12, marginTop: 4 },
  tabContainer: { flexDirection: 'row', backgroundColor: '#FFF', elevation: 2 },
  tabButton: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  activeTab: { borderBottomWidth: 3, borderBottomColor: '#8B0000' },
  tabText: { fontSize: 13, color: '#666' },
  activeTabText: { color: '#8B0000', fontWeight: 'bold' },
  scrollContent: { padding: 16 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', marginVertical: 10, color: '#333' },
  card: { backgroundColor: '#FFF', borderRadius: 8, padding: 14, marginBottom: 12, elevation: 1 },
  cardHeader: { fontSize: 15, fontWeight: 'bold', color: '#8B0000', marginBottom: 8 },
  inputRow: { flexDirection: 'row', gap: 10, marginBottom: 6 },
  inputLabel: { fontSize: 12, fontWeight: '600', color: '#555', marginTop: 4 },
  input: { backgroundColor: '#F0F0F0', borderRadius: 6, padding: 8, marginTop: 2, fontSize: 13, borderWidth: 1, borderColor: '#DDD' },
  shiftRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  shiftCard: { flex: 1, padding: 12, backgroundColor: '#FFF', borderRadius: 8, borderWidth: 1, borderColor: '#DDD', alignItems: 'center' },
  activeShiftCard: { backgroundColor: '#8B0000', borderColor: '#8B0000' },
  shiftText: { fontSize: 12, color: '#333' },
  activeShiftText: { color: '#FFF', fontWeight: 'bold' },
  planCard: { backgroundColor: '#FFF', padding: 14, borderRadius: 8, borderWidth: 1, borderColor: '#DDD', marginBottom: 10 },
  selectedPlan: { borderColor: '#8B0000', borderWidth: 2, backgroundColor: '#FFF5F5' },
  planTitle: { fontSize: 15, fontWeight: 'bold', color: '#8B0000' },
  planSub: { fontSize: 12, color: '#666', marginTop: 2 },
  activeCard: { borderLeftWidth: 5, borderLeftColor: '#2E7D32' },
  pausedCard: { borderLeftWidth: 5, borderLeftColor: '#C62828' },
  statusText: { fontSize: 13, color: '#555', marginVertical: 6 },
  actionBtn: { paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  pauseBtn: { backgroundColor: '#C62828' },
  resumeBtn: { backgroundColor: '#2E7D32' },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 13 },
  addonRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  addonName: { fontSize: 14, fontWeight: '600' },
  addonPrice: { fontSize: 12, color: '#666' },
  counterRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  counterBtn: { width: 30, height: 30, backgroundColor: '#EEE', borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  counterText: { fontSize: 16, fontWeight: 'bold' },
  counterValue: { fontSize: 15, fontWeight: 'bold' },
  billCard: { backgroundColor: '#EFEBE9', padding: 14, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#D7CCC8' },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 2 },
  billLabel: { fontSize: 13, color: '#555' },
  billValue: { fontSize: 13, fontWeight: '600', color: '#333' },
  divider: { height: 1, backgroundColor: '#BCAAA4', marginVertical: 6 },
  totalLabel: { fontSize: 15, fontWeight: 'bold', color: '#8B0000' },
  totalValue: { fontSize: 16, fontWeight: 'bold', color: '#8B0000' },
  saveBtn: { backgroundColor: '#2E7D32', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 4 },
  saveBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  eventGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  eventChip: { backgroundColor: '#FFF', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#DDD' },
  selectedEventChip: { backgroundColor: '#8B0000', borderColor: '#8B0000' },
  eventChipText: { fontSize: 12, color: '#333' },
  selectedEventChipText: { color: '#FFF', fontWeight: 'bold' },
  gridRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  gridCard: { flex: 1, padding: 14, borderRadius: 8, alignItems: 'center' },
  gridNumber: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  gridLabel: { fontSize: 11, color: '#555', marginTop: 2 },
  clusterTitle: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  clusterDetail: { fontSize: 12, color: '#666', marginTop: 4 },
});

