import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

const QUEUE_STORAGE_KEY = 'offline_request_queue';

class OfflineQueue {
  constructor() {
    this.queue = [];
    this.isProcessing = false;
  }

  // Load queue from storage
  async init() {
    try {
      const storedQueue = await AsyncStorage.getItem(QUEUE_STORAGE_KEY);
      if (storedQueue) {
        this.queue = JSON.parse(storedQueue);
      }
    } catch (error) {
      console.error('Failed to load offline queue', error);
    }
  }

  // Add a request to the queue
  async addRequest(endpoint, method, data = null) {
    const request = {
      id: Date.now().toString(),
      endpoint,
      method,
      data,
      timestamp: new Date().toISOString(),
    };

    this.queue.push(request);
    await this.persist();
  }

  // Persist queue to storage
  async persist() {
    try {
      await AsyncStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(this.queue));
    } catch (error) {
      console.error('Failed to persist offline queue', error);
    }
  }

  // Process the queue when back online
  async processQueue() {
    if (this.isProcessing || this.queue.length === 0) return;

    this.isProcessing = true;
    console.log(`Processing ${this.queue.length} offline requests...`);

    const failedRequests = [];

    for (const request of this.queue) {
      try {
        await api({
          url: request.endpoint,
          method: request.method,
          data: request.data,
        });
        console.log(`Request ${request.id} synced successfully`);
      } catch (error) {
        console.error(`Request ${request.id} failed again:`, error.message);
        failedRequests.push(request); // Keep it in the queue for next retry
      }
    }

    this.queue = failedRequests;
    await this.persist();
    this.isProcessing = false;
  }

  getQueue() {
    return this.queue;
  }
}

const offlineQueue = new OfflineQueue();
export default offlineQueue;
