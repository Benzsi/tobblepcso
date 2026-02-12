import { Stack, Text, Card, Group, Title, Divider } from '@mantine/core'
import { IconMapPin, IconPackage } from '@tabler/icons-react'

interface Product { id: string; name: string; price: number }
interface Store { id: string; name: string; address: string; city: string }
interface ShippingMethod { value: string; label: string }
interface PaymentMethod { value: string; label: string }

interface SummaryStepProps {
  product: Product | null
  store: Store | null
  shipping: string
  payment: string
  name: string
  email: string
  phone: string
  address: string
  shippingMethods: ShippingMethod[]
  paymentMethods: PaymentMethod[]
}

export default function SummaryStep({
  product,
  store,
  shipping,
  payment,
  name,
  email,
  phone,
  address,
  shippingMethods,
  paymentMethods,
}: SummaryStepProps) {
  const shippingLabel = shippingMethods.find((m) => m.value === shipping)?.label
  const paymentLabel = paymentMethods.find((m) => m.value === payment)?.label

  return (
    <div>
      <Title order={3} mb={20}>Rendelés Összefoglalása</Title>
      <Stack gap="lg" mb={30}>
        <div>
          <Title order={4} mb={15}>Termék</Title>
          <Card p="md" radius="md" withBorder style={{ backgroundColor: '#f0f9ff' }}>
            <Group justify="space-between">
              <Text>{product?.name}</Text>
              <Text fw={700} c="blue">{product?.price.toLocaleString('hu-HU')} Ft</Text>
            </Group>
          </Card>
        </div>

        <Divider />

        <div>
          <Title order={4} mb={15}>Szállítás</Title>
          <Stack gap="sm">
            <Group>
              <IconMapPin size={18} color="#667eea" />
              <div>
                <Text fw={600}>{store?.name}</Text>
                <Text size="sm" c="dimmed">{store?.address}</Text>
              </div>
            </Group>
            <Group>
              <IconPackage size={18} color="#667eea" />
              <Text fw={600}>{shippingLabel}</Text>
            </Group>
          </Stack>
        </div>

        <Divider />

        <div>
          <Title order={4} mb={15}>Személyes Adatok</Title>
          <Stack gap="xs">
            <Group>
              <Text fw={600} w={100}>Név:</Text>
              <Text>{name}</Text>
            </Group>
            <Group>
              <Text fw={600} w={100}>Email:</Text>
              <Text>{email}</Text>
            </Group>
            <Group>
              <Text fw={600} w={100}>Telefon:</Text>
              <Text>{phone}</Text>
            </Group>
            {address && (
              <Group>
                <Text fw={600} w={100}>Cím:</Text>
                <Text>{address}</Text>
              </Group>
            )}
          </Stack>
        </div>

        <Divider />

        <div>
          <Title order={4} mb={15}>Fizetés</Title>
          <Text fw={600}>{paymentLabel}</Text>
        </div>

        <Card p="lg" radius="md" style={{ backgroundColor: '#e7f5ff', border: '2px solid #667eea' }}>
          <Group justify="space-between">
            <Title order={4}>Végösszeg:</Title>
            <Title order={2} c="blue">{product?.price.toLocaleString('hu-HU')} Ft</Title>
          </Group>
        </Card>
      </Stack>
    </div>
  )
}
