import { API_URL, METER_ID, MeterData } from './types';

export const fetchMeterData = async (): Promise<MeterData | null> => {
  try {
    const response = await fetch(`${API_URL}/reports/meter/${METER_ID}`);
    if (response.ok) {
      const data = await response.json();
      return {
        balance: data.meter_info.current_balance,
        consumption: data.meter_info.total_consumption,
        status: data.meter_info.status,
        dailyUsage: 45,
        lastRecharge: data.meter_info.last_recharge_date,
        pricePerLiter: 0.5,
      };
    }
  } catch (error) {
    console.log('API non disponible - Mode démo');
  }
  return null;
};

export const sendRecharge = async (amount: number, method: 'OM' | 'MOMO'): Promise<boolean> => {
  try {
    const response = await fetch(`${API_URL}/meter/recharge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        meter_id: METER_ID,
        amount,
        payment_method: method,
        transaction_id: `${method}${Date.now()}`,
      }),
    });
    return response.ok;
  } catch (error) {
    console.log('Erreur recharge');
    return false;
  }
};