import {useMemo, useRef, useState} from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux';
import {Alert, Button, FormGroup, Label} from 'reactstrap';
import {Formik, Form, Field, ErrorMessage} from 'formik';
import {FaStar, FaPen} from 'react-icons/fa';
import Header from './Header';
import StarRating from './StarRating';
import {ReviewValidation} from '../validations/ReviewValidation';
import {addReview, updateReview} from '../features/ReviewsSlice';
import {toggleSavedBook} from '../features/UserSlice';

const formatVerdictCopy=(count)=>{
    if(!count) return 'No community ratings yet.';
    return `Based on ${count} ${count===1?'review':'reviews'}.`;
};

const formatPublished=(value)=>{
    if(value==null || value==='') return '';
    const str=String(value);
    if(/^\d{4}-\d{2}-\d{2}$/.test(str)){
        const date=new Date(`${str}T00:00:00`);
        if(!Number.isNaN(date.getTime())){
            return date.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
        }
    }
    return str;
};

const BookDetails=()=>{
    const {id}=useParams();
    const navigate=useNavigate();
    const dispatch=useDispatch();
    const reviewRef=useRef(null);
    const [sortOrder,setSortOrder]=useState('oldest');
    const [editingId,setEditingId]=useState(null);

    const book=useSelector((state)=>state.books.books.find((b)=>b.id===id));
    const reviews=useSelector((state)=>
        state.reviews.reviews.filter((r)=>r.bookId===id)
    );
    const user=useSelector((state)=>state.user.user);
    const saved=user.savedBooks?.includes(id);

    const avg=useMemo(()=>{
        if(!reviews.length) return 0;
        return reviews.reduce((s,r)=>s+r.rating,0)/reviews.length;
    },[reviews]);

    const sortedReviews=useMemo(()=>{
        const list=[...reviews];
        list.sort((a,b)=>{
            const da=new Date(a.createdAt).getTime();
            const db=new Date(b.createdAt).getTime();
            return sortOrder==='oldest'?da-db:db-da;
        });
        return list;
    },[reviews,sortOrder]);

    if(!book){
        return(
            <div className="app-shell discover-shell">
                <Header showSearch/>
                <main className="page-body">
                    <Alert color="warning">Book not found.</Alert>
                    <Button color="dark" onClick={()=>navigate('/home')}>Back to books</Button>
                </main>
            </div>
        );
    }

    const handleReview=(values,{resetForm})=>{
        dispatch(addReview({
            bookId:book.id,
            userId:user.id,
            username:user.username||user.name,
            rating:values.rating,
            text:values.text
        }));
        resetForm();
    };

    const handleEditReview=(review,values)=>{
        dispatch(updateReview({
            id:review.id,
            rating:values.rating,
            text:values.text,
            username:user.username||user.name
        }));
        setEditingId(null);
    };

    const handleSaveShelf=async()=>{
        await dispatch(toggleSavedBook(id));
        navigate('/home#shelf');
    };

    const openReviewForm=()=>{
        reviewRef.current?.scrollIntoView({behavior:'smooth',block:'start'});
    };

    return(
        <div className="app-shell discover-shell">
            <Header showSearch/>
            <main className="page-body book-details-page">
                <nav className="book-breadcrumb">
                    <Link to="/home">Discover</Link>
                    <span>/</span>
                    <span>{book.category}</span>
                    <span>/</span>
                    <strong>{book.title}</strong>
                </nav>

                <section className="book-hero-panel">
                    <div className="book-hero-cover">
                        {book.cover?(
                            <img src={book.cover} alt={book.title}/>
                        ):(
                            <div className="cover-placeholder">{book.title.slice(0,1)}</div>
                        )}
                    </div>
                    <div className="book-hero-info">
                        <p className="book-genre">{book.category}</p>
                        <h1>{book.title}</h1>
                        <p className="book-hero-author">by {book.author}</p>
                        <p className="book-hero-tagline">{book.description}</p>
                        <p className="book-hero-rating">
                            <FaStar/> {avg?avg.toFixed(1):'—'} out of 5
                            <span>
                                {' '}· {reviews.length} reader {reviews.length===1?'review':'reviews'}
                            </span>
                        </p>
                        <div className="book-hero-actions">
                            <button type="button" className="btn-primary-ink" onClick={openReviewForm}>
                                Write review
                            </button>
                            <button
                                type="button"
                                className="btn-secondary-ink"
                                onClick={handleSaveShelf}
                            >
                                {saved?'Saved to shelf':'Save to my shelf'}
                            </button>
                        </div>
                    </div>
                </section>

                <div className="book-details-layout">
                    <div className="book-details-main">
                        <section className="detail-card">
                            <h2>Synopsis</h2>
                            <p>{book.synopsis||book.description}</p>
                            <p className="book-meta-line">
                                Published {formatPublished(book.year)} · {book.pages} pages · {book.language}
                            </p>
                        </section>

                        <section className="detail-card">
                            <div className="reviews-head">
                                <h2>Reader reviews ({reviews.length})</h2>
                                <button
                                    type="button"
                                    className="reviews-sort-btn"
                                    onClick={()=>setSortOrder((s)=>s==='oldest'?'newest':'oldest')}
                                >
                                    {sortOrder==='oldest'?'Oldest first ↓':'Newest first ↓'}
                                </button>
                            </div>

                            {sortedReviews.length===0&&(
                                <p className="text-muted mb-0">No reviews yet. Be the first.</p>
                            )}

                            {sortedReviews.map((r)=>{
                                const isOwner=r.userId===user.id;
                                const displayName=isOwner?(user.username||user.name):r.username;

                                if(editingId===r.id){
                                    return(
                                        <article key={r.id} className="reader-review">
                                            <Formik
                                                initialValues={{text:r.text,rating:r.rating}}
                                                validationSchema={ReviewValidation}
                                                onSubmit={(values)=>handleEditReview(r,values)}
                                            >
                                                {({values,setFieldValue})=>(
                                                    <Form>
                                                        <div className="rating-row mb-2">
                                                            <StarRating
                                                                editable
                                                                size={20}
                                                                value={values.rating}
                                                                onChange={(n)=>setFieldValue('rating',n)}
                                                            />
                                                            <span className="rating-label">{values.rating}/5</span>
                                                        </div>
                                                        <Field
                                                            as="textarea"
                                                            name="text"
                                                            rows="4"
                                                            className="form-control write-review-input"
                                                        />
                                                        <ErrorMessage name="text" component="p" className="field-error"/>
                                                        <div className="write-review-footer">
                                                            <Button
                                                                type="button"
                                                                className="btn-secondary-ink"
                                                                onClick={()=>setEditingId(null)}
                                                            >
                                                                Cancel
                                                            </Button>
                                                            <Button color="dark" type="submit" className="btn-primary-ink">
                                                                Save review
                                                            </Button>
                                                        </div>
                                                    </Form>
                                                )}
                                            </Formik>
                                        </article>
                                    );
                                }

                                return(
                                    <article key={r.id} className="reader-review">
                                        <div className="reader-review-top">
                                            <div className="reader-identity">
                                                <span className="reader-avatar">
                                                    {(displayName||'?').slice(0,1).toUpperCase()}
                                                </span>
                                                <div>
                                                    <strong>{displayName}</strong>
                                                </div>
                                            </div>
                                            <div className="reader-review-actions">
                                                <p className="reader-score">
                                                    <FaStar/> {r.rating}/5
                                                </p>
                                                {isOwner&&(
                                                    <button
                                                        type="button"
                                                        className="review-edit-pen"
                                                        onClick={()=>setEditingId(r.id)}
                                                        aria-label="Edit review"
                                                    >
                                                        <FaPen/>
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                        <p className="reader-text">{r.text}</p>
                                    </article>
                                );
                            })}
                        </section>

                        <section className="detail-card write-review-card" ref={reviewRef}>
                            <h2>Write review</h2>
                            <p className="write-review-as">
                                Reviewing as {user.username||user.name}
                            </p>

                            <Formik
                                initialValues={{text:'',rating:0}}
                                validationSchema={ReviewValidation}
                                onSubmit={handleReview}
                            >
                                {({values,setFieldValue})=>(
                                    <Form>
                                        <div className="rating-row">
                                            <StarRating
                                                editable
                                                size={22}
                                                value={values.rating}
                                                onChange={(n)=>setFieldValue('rating',n)}
                                            />
                                            <span className="rating-label">
                                                Your rating: {values.rating?`${values.rating}/5`:'—/5'}
                                            </span>
                                        </div>
                                        <ErrorMessage name="rating" component="p" className="field-error"/>

                                        <FormGroup className="mt-3">
                                            <Label for="text">Review</Label>
                                            <Field
                                                as="textarea"
                                                name="text"
                                                rows="5"
                                                className="form-control write-review-input"
                                                placeholder="Write your review..."
                                            />
                                            <ErrorMessage name="text" component="p" className="field-error"/>
                                        </FormGroup>

                                        <div className="write-review-footer write-review-footer-end">
                                            <Button color="dark" type="submit" className="btn-primary-ink">
                                                Submit review
                                            </Button>
                                        </div>
                                    </Form>
                                )}
                            </Formik>
                        </section>
                    </div>

                    <aside className="book-details-side">
                        <section className="detail-card verdict-card">
                            <h2>The reader verdict</h2>
                            <p className="verdict-score">
                                {avg?avg.toFixed(1):'—'} <span>/ 5</span>
                            </p>
                            <p className="verdict-copy">{formatVerdictCopy(reviews.length)}</p>
                            <p className="verdict-note">Illustrative community ratings.</p>
                        </section>

                        <section className="detail-card">
                            <h2>Find the book nearby</h2>
                            {
                                book.lat!=null&&book.lng!=null
                                ?
                                <div className='map-google'>
                                    <iframe src={`https://maps.google.com/maps?q=${book.lat},${book.lng}&h1=es;&output=embed`} width="auto" height="auto"  />
                                </div>
                                :
                                <div className='map-panel map-notfound'>
                                    <p>Location not found</p>
                                </div>
                            }
                            <div className="shop-block">
                                <strong>{book.shopName||'The Chapter House'}</strong>
                                <p className="shop-hours">Open today · 10:00–20:00</p>
                            </div>
                        </section>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default BookDetails;
