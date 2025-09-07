import React from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

enum CallStatus {
  INACTIVE = 'INACTIVE',
  CONNECTING = 'CONNECTING',
  ACTIVE = 'ACTIVE',
  FINISHED = 'FINISHED',
}

interface AgentProps {
  userName: string
}

const Agent = ({ userName }: AgentProps) => {
  const currentCallStatus = CallStatus.ACTIVE
  const isSpeaking = true
  const messages = ['Whats your name?', 'My name is Adam, nice to meet you']
  const lastMessage = messages[messages.length - 1]

  return (
    <>
      <div className="call-view">
        <div className="card-interviewer">
          <div className="avatar relative">
            <Image
              src="/ai-avatar.png"
              alt="ai avatar"
              width={65}
              height={54}
              className="object-cover"
            />
            {isSpeaking && <span className="animate-speak absolute top-0 right-0" />}
          </div>
          <h3>AI Interviewer</h3>
        </div>

        <div className="card-border">
          <div className="card-content flex flex-col items-center">
            <Image
              src="/user-avatar.png"
              alt="user avatar"
              width={539}
              height={539}
              className="rounded-full object-cover"
            />
            <h3>{userName}</h3>
          </div>
        </div>

        {messages.length > 0 && (
          <div className="transcript-border">
            <div className="transcript">
              <p
                key={lastMessage}
                className={cn(
                  'transition-opacity duration-500 opacity-0',
                  'animate-fadeIn opacity-100'
                )}
              >
                {lastMessage}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="w-full flex justify-center mt-4">
        {currentCallStatus !== CallStatus.ACTIVE ? (
          <button className="relative btn-call">
            <span
              className={cn(
                'absolute animate-ping rounded-full opacity-75',
                currentCallStatus !== CallStatus.CONNECTING && 'hidden'
              )}
            />
            <span>
              {currentCallStatus === CallStatus.INACTIVE ||
              currentCallStatus === CallStatus.FINISHED
                ? 'Call'
                : '...'}
            </span>
          </button>
        ) : (
          <button className="btn-disconnect">End</button>
        )}
      </div>
    </>
  )
}

export default Agent
