import { reactive, computed } from 'vue'

type CartItem = { name: string; price: number; quantity: number; image: string }

export const cart = reactive({
  items: [] as CartItem[],

  addItem(tour: { name: string; price: number; image: string }) {
    const existing = this.items.find(item => item.name === tour.name)
    if (existing) {
      existing.quantity++
    } else {
      this.items.push({
        name: tour.name,
        price: tour.price,
        quantity: 1,
        image: tour.image,
      })
    }
  },

  removeItem(name: string) {
    const index = this.items.findIndex(item => item.name === name)
    if (index !== -1) {
      if (this.items[index].quantity > 1) {
        this.items[index].quantity--
      } else {
        this.items.splice(index, 1)
      }
    }
  },

  deleteItem(name: string) {
    const index = this.items.findIndex(item => item.name === name)
    if (index !== -1) {
      this.items.splice(index, 1)
    }
  },

  clearCart() {
    this.items = []
  },

  get total() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  },

  get itemCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0)
  }
})