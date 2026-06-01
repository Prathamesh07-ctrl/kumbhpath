'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/providers/auth-provider'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Users,
  Car,
  Package,
  DollarSign,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock,
  Loader2,
} from 'lucide-react'

interface AdminStats {
  totalUsers: number
  totalBookings: number
  activeBookings: number
  completedBookings: number
  totalRevenue: number
  pendingPayments: number
}

export default function AdminDashboard() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && user?.role !== 'ADMIN') {
      router.push('/')
    }
  }, [user, authLoading, router])

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      fetchStats()
    }
  }, [user])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/stats')
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-center items-center">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    )
  }

  if (user?.role !== 'ADMIN') {
    return null
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Manage bookings, users, and tour packages
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Users"
          value={stats?.totalUsers || 0}
          icon={<Users className="h-5 w-5" />}
          color="blue"
        />
        <StatCard
          title="Active Bookings"
          value={stats?.activeBookings || 0}
          icon={<Car className="h-5 w-5" />}
          color="green"
        />
        <StatCard
          title="Total Revenue"
          value={`₹${stats?.totalRevenue || 0}`}
          icon={<DollarSign className="h-5 w-5" />}
          color="yellow"
        />
        <StatCard
          title="Completed Trips"
          value={stats?.completedBookings || 0}
          icon={<CheckCircle className="h-5 w-5" />}
          color="purple"
        />
      </div>

      {/* Management Tabs */}
      <Tabs defaultValue="bookings" className="space-y-4">
        <TabsList>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="packages">Packages</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
        </TabsList>

        <TabsContent value="bookings">
          <BookingsManagement />
        </TabsContent>

        <TabsContent value="users">
          <UsersManagement />
        </TabsContent>

        <TabsContent value="packages">
          <PackagesManagement />
        </TabsContent>

        <TabsContent value="payments">
          <PaymentsManagement />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string
  value: string | number
  icon: React.ReactNode
  color: 'blue' | 'green' | 'yellow' | 'purple'
}) {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    purple: 'bg-purple-500',
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={`${colorClasses[color]} text-white rounded-full p-2`}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  )
}

function BookingsManagement() {
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const response = await fetch('/api/admin/bookings')
      if (response.ok) {
        const data = await response.json()
        setBookings(data)
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateBookingStatus = async (bookingId: string, status: string) => {
    try {
      const response = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })

      if (response.ok) {
        fetchBookings()
      }
    } catch (error) {
      console.error('Failed to update booking:', error)
    }
  }

  if (loading) {
    return <Loader2 className="h-6 w-6 animate-spin mx-auto" />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Bookings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-4">ID</th>
                <th className="text-left py-2 px-4">User</th>
                <th className="text-left py-2 px-4">Route</th>
                <th className="text-left py-2 px-4">Status</th>
                <th className="text-left py-2 px-4">Amount</th>
                <th className="text-left py-2 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b">
                  <td className="py-2 px-4 font-mono text-sm">
                    {booking.id.slice(0, 8)}...
                  </td>
                  <td className="py-2 px-4">{booking.user?.name || 'Unknown'}</td>
                  <td className="py-2 px-4 text-sm">
                    {booking.pickupAddress} → {booking.dropoffAddress}
                  </td>
                  <td className="py-2 px-4">
                    <StatusBadge status={booking.status} />
                  </td>
                  <td className="py-2 px-4">₹{booking.fareEstimate}</td>
                  <td className="py-2 px-4">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateBookingStatus(booking.id, 'CONFIRMED')}
                      >
                        Confirm
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateBookingStatus(booking.id, 'COMPLETED')}
                      >
                        Complete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bookings.length === 0 && (
            <p className="text-center text-muted-foreground py-8">
              No bookings found
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function UsersManagement() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/admin/users')
      if (response.ok) {
        const data = await response.json()
        setUsers(data)
      }
    } catch (error) {
      console.error('Failed to fetch users:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loader2 className="h-6 w-6 animate-spin mx-auto" />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Users</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-4">Name</th>
                <th className="text-left py-2 px-4">Email/Phone</th>
                <th className="text-left py-2 px-4">Role</th>
                <th className="text-left py-2 px-4">Provider</th>
                <th className="text-left py-2 px-4">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b">
                  <td className="py-2 px-4">{user.name || 'N/A'}</td>
                  <td className="py-2 px-4 text-sm">
                    {user.email || user.phone || 'N/A'}
                  </td>
                  <td className="py-2 px-4">
                    <Badge variant={user.role === 'ADMIN' ? 'destructive' : 'secondary'}>
                      {user.role}
                    </Badge>
                  </td>
                  <td className="py-2 px-4">{user.authProvider}</td>
                  <td className="py-2 px-4 text-sm">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && (
            <p className="text-center text-muted-foreground py-8">
              No users found
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function PackagesManagement() {
  const [packages, setPackages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPackages()
  }, [])

  const fetchPackages = async () => {
    try {
      const response = await fetch('/api/packages')
      if (response.ok) {
        const data = await response.json()
        setPackages(data)
      }
    } catch (error) {
      console.error('Failed to fetch packages:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loader2 className="h-6 w-6 animate-spin mx-auto" />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tour Packages</CardTitle>
        <Button className="mt-2" size="sm">
          Add New Package
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {packages.map((pkg) => (
            <Card key={pkg.id}>
              <CardHeader>
                <CardTitle className="text-lg">{pkg.name}</CardTitle>
                <Badge variant={pkg.isActive ? 'default' : 'secondary'}>
                  {pkg.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  {pkg.category} • {pkg.duration}
                </p>
                <p className="font-semibold">₹{pkg.pricePerPerson}/person</p>
              </CardContent>
            </Card>
          ))}
        </div>
        {packages.length === 0 && (
          <p className="text-center text-muted-foreground py-8">
            No packages found
          </p>
        )}
      </CardContent>
    </Card>
  )
}

function PaymentsManagement() {
  const [payments, setPayments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPayments()
  }, [])

  const fetchPayments = async () => {
    try {
      const response = await fetch('/api/admin/payments')
      if (response.ok) {
        const data = await response.json()
        setPayments(data)
      }
    } catch (error) {
      console.error('Failed to fetch payments:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loader2 className="h-6 w-6 animate-spin mx-auto" />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-4">Payment ID</th>
                <th className="text-left py-2 px-4">User</th>
                <th className="text-left py-2 px-4">Type</th>
                <th className="text-left py-2 px-4">Amount</th>
                <th className="text-left py-2 px-4">Status</th>
                <th className="text-left py-2 px-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} className="border-b">
                  <td className="py-2 px-4 font-mono text-sm">
                    {payment.id.slice(0, 8)}...
                  </td>
                  <td className="py-2 px-4">{payment.user?.name || 'Unknown'}</td>
                  <td className="py-2 px-4">
                    <Badge>{payment.bookingType}</Badge>
                  </td>
                  <td className="py-2 px-4">₹{payment.amount}</td>
                  <td className="py-2 px-4">
                    <PaymentStatusBadge status={payment.status} />
                  </td>
                  <td className="py-2 px-4 text-sm">
                    {new Date(payment.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {payments.length === 0 && (
            <p className="text-center text-muted-foreground py-8">
              No payments found
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function StatusBadge({ status }: { status: string }) {
  const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    SEARCHING: 'secondary',
    CONFIRMED: 'default',
    IN_PROGRESS: 'default',
    COMPLETED: 'default',
    CANCELLED: 'destructive',
  }

  return <Badge variant={variants[status] || 'outline'}>{status}</Badge>
}

function PaymentStatusBadge({ status }: { status: string }) {
  const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
    CREATED: 'secondary',
    CAPTURED: 'default',
    SETTLED: 'default',
    FAILED: 'destructive',
  }

  return <Badge variant={variants[status] || 'outline'}>{status}</Badge>
}
