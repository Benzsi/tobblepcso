import { Paper, Text, Stack, Group, Title } from '@mantine/core'
import { IconMapPin } from '@tabler/icons-react'

interface Store { id: string; name: string; address: string; city: string }

interface ShippingMethod { value: string; label: string }

interface ShippingStepProps {
  store: Store | null
  shippingMethods: ShippingMethod[]
  selectedShipping: string
  onSelectShipping: (value: string) => void
}

export default function ShippingStep({
  store,
  shippingMethods,
  selectedShipping,
  onSelectShipping,
}: ShippingStepProps) {
  return (
    <div>
      <Title order={3} mb={20}>Szállítási Adatok</Title>
      <Stack gap="lg" mb={30}>
        {store && (
          <div>
            <Text fw={600} mb={10}>Átvételi Hely</Text>
            <Paper 
              p="md" 
              radius="md"
              style={{
                backgroundColor: '#e7f5ff',
                border: '2px solid #667eea',
                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.2)'
              }}
            >
              <Group gap="xs">
                <IconMapPin size={18} color="#667eea" />
                <Text fw={600} c="blue">{store.name}</Text>
              </Group>
              <Text size="sm" c="dimmed">{store.address}</Text>
            </Paper>
          </div>
        )}

        <div>
          <Text fw={600} mb={10}>Szállítási Mód *</Text>
          <Stack gap="sm">
            {shippingMethods.map((m) => (
              <Paper
                key={m.value}
                p="md"
                radius="md"
                withBorder
                onClick={() => onSelectShipping(m.value)}
                style={{
                  cursor: 'pointer',
                  border: selectedShipping === m.value ? '2px solid #667eea' : '1px solid #dee2e6',
                  backgroundColor: selectedShipping === m.value ? '#f0f9ff' : '#ffffff',
                  transition: 'all 0.3s ease',
                  boxShadow: selectedShipping === m.value ? '0 4px 12px rgba(102, 126, 234, 0.3)' : 'none'
                }}
              >
                <Group>
                  <div 
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      border: selectedShipping === m.value ? '2px solid #667eea' : '2px solid #dee2e6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: selectedShipping === m.value ? '#667eea' : '#ffffff',
                      transition: 'all 0.3s ease',
                      flexShrink: 0
                    }}
                  >
                    {selectedShipping === m.value && <Text fw={700} c="white" size="xs" style={{ fontSize: '10px', lineHeight: 1 }}>✓</Text>}
                  </div>
                  <Text fw={selectedShipping === m.value ? 600 : 500} size={selectedShipping === m.value ? 'lg' : 'md'}>{m.label}</Text>
                </Group>
              </Paper>
            ))}
          </Stack>
        </div>
      </Stack>
    </div>
  )
}
