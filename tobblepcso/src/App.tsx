import { useState } from 'react'
import { MantineProvider, Container, Button, Group, Stepper } from '@mantine/core'
import ProductStep from './components/ProductStep'
import ShippingStep from './components/ShippingStep'
import PaymentStep from './components/PaymentStep'
import SummaryStep from './components/SummaryStep'

interface Product { 
  id: string; 
  name: string; 
  price: number
}

interface Store { 
  id: string; 
  name: string; 
  address: string; 
  city: string 
}

interface OrderData { 
  product: Product | null; 
  store: Store | null; 
  shipping: string; 
  payment: string; 
  name: string; 
  email: string; 
  phone: string; 
  address: string 
}

const products: Product[] = [
  { id: '1', name: 'Laptop', price: 1299 },
  { id: '2', name: 'Wireless Headphones', price: 199 },
  { id: '3', name: 'Smart Watch', price: 299 },
  { id: '4', name: 'USB-C Cable', price: 29 },
]

const shippingMethods = [
  { value: 'express', label: 'Expresz (1-2 nap): 3990 Ft' },
  { value: 'standard', label: 'Normál (3-5 nap): 1990 Ft' },
  { value: 'economy', label: 'Gazdaságos (5-7 nap): 990 Ft' },
]

const paymentMethods = [
  { value: 'card', label: 'Bankkártya' },
  { value: 'transfer', label: 'Bankszámlára átutalás' },
  { value: 'cash', label: 'Készpénz' },
]

function App() {
  const [step, setStep] = useState(0)
  const [orderData, setOrderData] = useState<OrderData>({
    product: null,
    store: null,
    shipping: '',
    payment: '',
    name: '',
    email: '',
    phone: '',
    address: '',
  })

  const handleFinalize = () => {
    console.log('Véglegesített rendelés:', {
      termék: orderData.product?.name,
      ár: orderData.product?.price,
      átvételi_hely: orderData.store?.name,
      cím: orderData.store?.address,
      szállítás: orderData.shipping,
      fizetés: orderData.payment,
      név: orderData.name,
      email: orderData.email,
      telefon: orderData.phone,
      megadott_cím: orderData.address || 'Nem adott meg',
      összeg: orderData.product?.price || 0,
    })
    alert('Rendelés sikeresen leadva! Részletek a konzolban.')
  }

  const validateStep = () => {
    if (step === 0 && !orderData.product) {
      alert('Válasszon ki egy terméket!')
      return false
    }
    if (step === 1 && !orderData.shipping) {
      alert('Töltse ki az összes szükséges adatot!')
      return false
    }
    if (step === 2 && (!orderData.payment || !orderData.name || !orderData.email || !orderData.phone)) {
      alert('Töltse ki az összes szükséges adatot!')
      return false
    }
    return true
  }

  const nextStep = () => setStep((current) => (current < 3 ? current + 1 : current))
  const prevStep = () => setStep((current) => (current > 0 ? current - 1 : current))

  return (
    <MantineProvider>
      <Container size="lg" py="xl">
        <Stepper active={step} onStepClick={setStep}>
          <Stepper.Step label="Termék" description="Válassz terméket">
            <ProductStep 
              products={products} 
              selectedProduct={orderData.product} 
              onSelectProduct={(p) => setOrderData({ ...orderData, product: p })} 
            />
          </Stepper.Step>

          <Stepper.Step label="Szállítás" description="Szállítási adatok">
            <ShippingStep 
              store={orderData.store} 
              shippingMethods={shippingMethods} 
              selectedShipping={orderData.shipping} 
              onSelectShipping={(s) => setOrderData({ ...orderData, shipping: s })} 
            />
          </Stepper.Step>

          <Stepper.Step label="Fizetés" description="Fizetési mód">
            <PaymentStep 
              paymentMethods={paymentMethods} 
              selectedPayment={orderData.payment} 
              name={orderData.name} 
              email={orderData.email} 
              phone={orderData.phone} 
              address={orderData.address} 
              onSelectPayment={(p) => setOrderData({ ...orderData, payment: p })} 
              onNameChange={(n) => setOrderData({ ...orderData, name: n })} 
              onEmailChange={(e) => setOrderData({ ...orderData, email: e })} 
              onPhoneChange={(p) => setOrderData({ ...orderData, phone: p })} 
              onAddressChange={(a) => setOrderData({ ...orderData, address: a })} 
            />
          </Stepper.Step>

          <Stepper.Completed>
            <SummaryStep 
              product={orderData.product} 
              store={orderData.store} 
              shipping={orderData.shipping} 
              payment={orderData.payment} 
              name={orderData.name} 
              email={orderData.email} 
              phone={orderData.phone} 
              address={orderData.address} 
              shippingMethods={shippingMethods} 
              paymentMethods={paymentMethods} 
            />
          </Stepper.Completed>
        </Stepper>

        <Group justify="center" mt="xl">
          <Button variant="default" onClick={prevStep}>Back</Button>
          <Button onClick={() => { if (step === 3) { handleFinalize() } else if (validateStep()) { nextStep() } }}>
            {step === 3 ? 'Rendelés Leadása' : 'Next step'}
          </Button>
        </Group>
      </Container>
    </MantineProvider>
  )
}

export default App
