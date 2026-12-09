import { useState, useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { CalendarDays } from 'lucide-react'
export default function Dday({ subjects }) {
  const [oldExam] = useLocalStorage('studiary_exam', null)
  const [exams, setExams] = useLocalStorage('studiary_exams', () => {
    if (oldExam !== null) {
      return [oldExam]
    }
    return []
  })
  const [index, setIndex] = useState(0)
  const [subject, setSubject] = useState('')
  const [year, setYear] = useState('')
  const [month, setMonth] = useState('')
  const [day, setDay] = useState('')
  const [hour, setHour] = useState('')
  const [minute, setMinute] = useState('')
  const [period, setPeriod] = useState('오전')
  const [now, setNow] = useState(Date.now())
  const [isOpen, setIsOpen] = useState(false)
  const [isEdit, setIsEdit] = useState(false)

  const exam = exams[index]

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now())
    }, 1000)
    return () => {
      clearInterval(timer)
    }
  }, [])

  const handleNext = () => {
    if (exams.length === 0) {
      return
    }
    if (index === exams.length - 1) {
      setIndex(0)
      return
    }
    setIndex(index + 1)
  }

  const handlePrev = () => {
    if (exams.length === 0) {
      return
    }
    if (index === 0) {
      setIndex(exams.length - 1)
      return
    }
    setIndex(index - 1)
  }

  const handleAdd = () => {
    setSubject('')
    setYear('')
    setMonth('')
    setDay('')
    setHour('')
    setMinute('')
    setPeriod('오전')
    setIsEdit(false)
    setIsOpen(true)
  }

  const handleOpen = () => {
    if (exam === undefined) {
      handleAdd()
      return
    }
    setSubject(exam.subject)
    const dateParts = exam.date.split('-')
    setYear(dateParts[0].slice(2))
    setMonth(dateParts[1])
    setDay(dateParts[2])

    const timeParts = exam.time.split(':')
    let savedHour = Number(timeParts[0])
    setPeriod('오전')

    if (savedHour >= 12) {
      setPeriod('오후')
    }
    if (savedHour > 12) {
      savedHour = savedHour - 12
    }
    if (savedHour === 0) {
      savedHour = 12
    }

    setHour(String(savedHour).padStart(2, '0'))
    setMinute(timeParts[1])
    setIsEdit(true)
    setIsOpen(true)
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  const handleSave = () => {
    if (subject === '') {
      alert('과목을 선택해주세요.')
      return
    }
    if (year.length !== 2) {
      alert('연도를 두 자리로 입력해주세요.')
      return
    }
    if (month === '') {
      alert('월을 입력해주세요.')
      return
    }
    if (day === '') {
      alert('일을 입력해주세요.')
      return
    }
    if (hour === '') {
      alert('시간을 입력해주세요.')
      return
    }
    if (minute === '') {
      alert('분을 입력해주세요.')
      return
    }

    const fullYear = 2000 + Number(year)
    const examDate = new Date(fullYear, Number(month) - 1, Number(day))

    if (examDate.getMonth() + 1 !== Number(month)) {
      alert('날짜를 확인해주세요.')
      return
    }
    if (examDate.getDate() !== Number(day)) {
      alert('날짜를 확인해주세요.')
      return
    }

    let examHour = Number(hour)
    const examMinute = Number(minute)

    if (examHour < 1) {
      alert('시간은 1부터 12까지 입력해주세요.')
      return
    }
    if (examHour > 12) {
      alert('시간은 1부터 12까지 입력해주세요.')
      return
    }
    if (examMinute < 0) {
      return
    }
    if (examMinute > 59) {
      alert('분은 0부터 59까지 입력해주세요.')
      return
    }
    if (examHour === 12) {
      examHour = 0
    }
    if (period === '오후') {
      examHour = examHour + 12
    }

    examDate.setHours(examHour, examMinute, 0, 0)

    if (examDate.getTime() <= Date.now()) {
      alert('시험 날짜를 선택해주세요.')
      return
    }

    const date = fullYear + '-' + month.padStart(2, '0') + '-' + day.padStart(2, '0')
    const examTime = String(examHour).padStart(2, '0') + ':' + String(examMinute).padStart(2, '0')

    const newExam = {
      subject: subject,
      date: date,
      time: examTime
    }

    if (isEdit === true) {
      const newExams = [...exams]
      newExams[index] = newExam
      setExams(newExams)
    } else {
      setExams([...exams, newExam])
      setIndex(exams.length)
    }

    setIsOpen(false)
  }

  const handleDelete = () => {
    const newExams = exams.filter((item, i) => i !== index)
    setExams(newExams)
    setIndex(0)
    setIsOpen(false)
  }

  const getRemainingTime = () => {
    if (exam === undefined) {
      return '시험 등록'
    }
    const examDate = new Date(exam.date + 'T' + exam.time)
    const difference = examDate.getTime() - now

    if (difference <= 0) {
      return '화이팅!'
    }

    const totalSeconds = Math.floor(difference / 1000)
    const days = Math.floor(totalSeconds / 86400)
    const hours = Math.floor(totalSeconds % 86400 / 3600)
    const minutes = Math.floor(totalSeconds % 3600 / 60)
    const seconds = totalSeconds % 60

    return days + '일 ' + hours + '시간 ' + minutes + '분 ' + seconds + '초'
  }

  const getExamSubject = () => {
    if (exam === undefined) {
      return 'Exam D-Day'
    }
    return exam.subject + ' D-Day'
  }

  const getPage = () => {
    if (exams.length === 0) {
      return '0/0'
    }
    return (index + 1) + '/' + exams.length
  }

  const showDelete = () => {
    if (isEdit === true) {
      return <button type="button" onClick={handleDelete}>삭제</button>
    }
    return null
  }

  const showSettings = () => {
    if (isOpen === true) {
      return (
        <div className="dday-settings">
          <h3>시험 일정 설정</h3>
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">과목 선택</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>

          <div className="dday-date">
            <input type="text" inputMode="numeric" maxLength={2} placeholder="년" value={year} onChange={(e) => setYear(e.target.value.replace(/[^0-9]/g, ''))} />
            <span>.</span>
            <input type="text" inputMode="numeric" maxLength={2} placeholder="월" value={month} onChange={(e) => setMonth(e.target.value.replace(/[^0-9]/g, ''))} />
            <span>.</span>
            <input type="text" inputMode="numeric" maxLength={2} placeholder="일" value={day} onChange={(e) => setDay(e.target.value.replace(/[^0-9]/g, ''))} />
          </div>

          <select value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option value="오전">오전</option>
            <option value="오후">오후</option>
          </select>

          <div className="dday-date">
            <input type="text" inputMode="numeric" maxLength={2} placeholder="시" value={hour} onChange={(e) => setHour(e.target.value.replace(/[^0-9]/g, ''))} />
            <span>:</span>
            <input type="text" inputMode="numeric" maxLength={2} placeholder="분" value={minute} onChange={(e) => setMinute(e.target.value.replace(/[^0-9]/g, ''))} />
          </div>

          <button type="button" onClick={handleSave}>저장</button>
          {showDelete()}
          <button type="button" onClick={handleClose}>닫기</button>
        </div>
      )
    }
    return null
  }

  return (
    <article className="stat-card dday-card">
      <span className="stat-icon">
        <CalendarDays size={18} />
      </span>
      <span>{getExamSubject()}</span>
      <strong className="dday-time" onClick={handleOpen}>
        {getRemainingTime()}
      </strong>
      <div className="dday-controls">
        <button type="button" onClick={handleAdd}>+</button>
        <button type="button" onClick={handlePrev} disabled={isOpen}>‹</button>
        <small>{getPage()}</small>
        <button type="button" onClick={handleNext} disabled={isOpen}>›</button>
      </div>
      {showSettings()}
    </article>
  )
}
