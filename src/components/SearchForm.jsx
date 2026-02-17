import React, { useEffect, useState } from 'react'
import { Formik, Form, Field, useFormikContext } from 'formik'
import { getDestinations } from '../services/api'

const ORIGINS = [
    { code: 'NYC', label: 'NYC — New York' },
    { code: 'LON', label: 'LON — London' },
    { code: 'PAR', label: 'PAR — Paris' },
    { code: 'BOM', label: 'BOM — Mumbai' },
    { code: 'BLR', label: 'BLR — Bengaluru' },
    { code: 'LAX', label: 'LAX — Los Angeles' },
]

function OriginWatcher({ setFieldValue, setFieldError, origin, setDestinations, setLoading }) {
    useEffect(() => {
        let mounted = true
        if (!origin) return
        setLoading(true)
        setFieldError('destination', undefined)
        setDestinations([])
        getDestinations(origin)
            .then((data) => {
                if (!mounted) return
                setDestinations(data || [])
                if ((data || []).length > 0) setFieldValue('destination', data[0])
            })
            .catch((err) => {
                if (!mounted) return
                setFieldError('destination', err.message || 'Network error')
            })
            .finally(() => mounted && setLoading(false))
        return () => {
            mounted = false
        }
    }, [origin])
    return null
}

export default function SearchForm({ onSearch }) {
    const [destinations, setDestinations] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    return (
        <div className="flight-card">
            <Formik
                initialValues={{ tripType: 'oneway', origin: ORIGINS[0].code, destination: '', departDate: '', returnDate: '', passengers: 1 }}
                onSubmit={(values) => onSearch(values)}
            >
                {({ values, setFieldValue, setFieldError }) => (
                    <Form className="search-panel" aria-label="flight-search-form">
                        <div className="flight-header" style={{ marginBottom: 6 }}>
                            <div className="title" />
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <div className="trip-toggle" role="tablist">
                                <button type="button" className={values.tripType === 'oneway' ? 'active' : ''} onClick={() => setFieldValue('tripType', 'oneway')}>
                                    One Way
                                </button>
                                <button type="button" className={values.tripType === 'return' ? 'active' : ''} onClick={() => setFieldValue('tripType', 'return')}>
                                    Return
                                </button>
                            </div>
                        </div>

                        <div className="divider" />

                        <OriginWatcher setFieldValue={setFieldValue} setFieldError={setFieldError} origin={values.origin} setDestinations={setDestinations} setLoading={setLoading} />

                        <div className="form-grid">
                            <div className="form-row">
                                <label>From</label>
                                <div className="input-group">
                                    <span className="input-group-text bg-black">✈️</span>
                                    <Field as="select" name="origin" className="form-select">
                                        {ORIGINS.map((o) => (
                                            <option key={o.code} value={o.code}>
                                                {o.label}
                                            </option>
                                        ))}
                                    </Field>
                                </div>
                            </div>

                            <div className="form-row">
                                <label>To</label>
                                {loading ? (
                                    <div className="form-control">Loading destinations...</div>
                                ) : error ? (
                                    <div className="form-control text-danger">{error}</div>
                                ) : (
                                    <div className="input-group">
                                        <span className="input-group-text bg-black">🧭</span>
                                        <Field as="select" name="destination" className="form-select">
                                            <option value="">Select Destination</option>
                                            {destinations.map((d) => (
                                                <option key={d} value={d}>
                                                    {d}
                                                </option>
                                            ))}
                                        </Field>
                                    </div>
                                )}
                            </div>

                            <div className="form-row">
                                <label>Departure</label>
                                <Field
                                    type="date"
                                    id="departDate"
                                    name="departDate"
                                    className="form-control bg-black text-white"
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <label>Return</label>
                                <Field 
                                 type="date" 
                                name="returnDate" 
                                className="form-control bg-black text-white" />
                            </div>

                            <div className="form-row">
                                <label>Passengers</label>
                                <Field as="select" name="passengers" className="form-select">
                                    <option value={1}>1 Adult</option>
                                    <option value={2}>2 Adults</option>
                                    <option value={3}>3 Adults</option>
                                    <option value={4}>4 Adults</option>
                                </Field>
                            </div>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <button type="submit" className="search-btn">
                                Search Flights
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    )
}
