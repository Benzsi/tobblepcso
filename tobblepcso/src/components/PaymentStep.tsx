import { Stack, Text, TextInput, Textarea, Paper, Group, Title } from '@mantine/core'

interface PaymentMethod { value: string; label: string }

interface PaymentStepProps {
  paymentMethods: PaymentMethod[]
  selectedPayment: string
  name: string
  email: string
  phone: string
  address: string
  onSelectPayment: (value: string) => void
  onNameChange: (value: string) => void
  onEmailChange: (value: string) => void
  onPhoneChange: (value: string) => void
  onAddressChange: (value: string) => void
}

export default function PaymentStep({
  paymentMethods,
  selectedPayment,
  name,
  email,
  phone,
  address,
  onSelectPayment,
  onNameChange,
  onEmailChange,
  onPhoneChange,
  onAddressChange,
}: PaymentStepProps) {
  return (
    <div>
      <Title order={3} mb={20}>Fizetési Adatok</Title>
      <Stack gap="lg" mb={30}>
        <div>
          <Text fw={600} mb={10}>Fizetési Módszer *</Text>
          <Stack gap="sm">
            {paymentMethods.map((m) => (
              <Paper
                key={m.value}
                p="md"
                radius="md"
                withBorder
                onClick={() => onSelectPayment(m.value)}
                style={{
                  cursor: 'pointer',
                  border: selectedPayment === m.value ? '2px solid #667eea' : '1px solid #dee2e6',
                  backgroundColor: selectedPayment === m.value ? '#f0f9ff' : '#ffffff',
                  transition: 'all 0.3s ease',
                  boxShadow: selectedPayment === m.value ? '0 4px 12px rgba(102, 126, 234, 0.3)' : 'none'
                }}
              >
                <Group>
                  <div 
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      border: selectedPayment === m.value ? '2px solid #667eea' : '2px solid #dee2e6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: selectedPayment === m.value ? '#667eea' : '#ffffff',
                      transition: 'all 0.3s ease',
                      flexShrink: 0
                    }}
                  >
                    {selectedPayment === m.value && <Text fw={700} c="white" size="xs" style={{ fontSize: '10px', lineHeight: 1 }}>✓</Text>}
                  </div>
                  <Text fw={selectedPayment === m.value ? 600 : 500} size={selectedPayment === m.value ? 'lg' : 'md'}>{m.label}</Text>
                </Group>
              </Paper>
            ))}
          </Stack>
        </div>

        <TextInput
          label="Teljes név *"
          value={name}
          onChange={(e) => onNameChange(e.currentTarget.value)}
          placeholder="Pl: Kiss János"
          size="md"
        />

        <TextInput
          label="Email *"
          value={email}
          onChange={(e) => onEmailChange(e.currentTarget.value)}
          placeholder="email@example.com"
          size="md"
        />

        <TextInput
          label="Telefonszám *"
          value={phone}
          onChange={(e) => onPhoneChange(e.currentTarget.value)}
          placeholder="+36 70 123 4567"
          size="md"
        />

        <Textarea
          label="Szállítási cím (opcionális)"
          value={address}
          onChange={(e) => onAddressChange(e.currentTarget.value)}
          placeholder="Írja be a szállítási címet..."
          minRows={3}
        />
      </Stack>
    </div>
  )
}
